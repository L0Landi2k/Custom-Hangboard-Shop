<?php
/**
 * Tracking mit Einwilligung (DSGVO/TTDSG):
 * - Google Analytics 4 (Kategorie "statistics") mit Google Consent Mode v2
 * - Meta Pixel (Kategorie "marketing")
 * Geladen wird erst, wenn ein Consent-Plugin über die WP Consent API zustimmt.
 * Ohne Consent-Plugin oder ohne IDs: nichts.
 *
 * E-Commerce-Ereignisse: view_item, add_to_cart, begin_checkout, purchase.
 *
 * @package HangboardShop
 */

defined( 'ABSPATH' ) || exit;

class HBS_Tracking {

	public static function init() {
		add_action( 'wp_head', array( __CLASS__, 'kopf' ), 5 );
		add_action( 'wp_footer', array( __CLASS__, 'ereignisse' ), 50 );
		// Dieses Plugin erklärt, dass es die WP Consent API beachtet.
		add_filter( 'wp_consent_api_registered_' . plugin_basename( HBS_DATEI ), '__return_true' );
	}

	private static function aktiv() {
		$e = HBS::einst();
		return ( $e['ga4_id'] || $e['meta_pixel_id'] ) && ! is_admin() && ! ( function_exists( 'wp_is_serving_rest_request' ) && wp_is_serving_rest_request() );
	}

	public static function kopf() {
		if ( ! self::aktiv() ) {
			return;
		}
		$e = HBS::einst();
		?>
<script id="hbs-tracking">
(function(){
  var GA=<?php echo wp_json_encode( $e['ga4_id'] ); ?>, PX=<?php echo wp_json_encode( $e['meta_pixel_id'] ); ?>, geladen={s:false,m:false}, warte=[];
  window.dataLayer=window.dataLayer||[]; function gtag(){dataLayer.push(arguments);} window.gtag=window.gtag||gtag;
  gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});
  function hat(k){return typeof window.wp_has_consent==='function' && window.wp_has_consent(k);}
  function lade(src){var s=document.createElement('script');s.async=true;s.src=src;document.head.appendChild(s);}
  function statistik(){ if(geladen.s||!GA||!hat('statistics'))return; geladen.s=true;
    gtag('consent','update',{analytics_storage:'granted'}); lade('https://www.googletagmanager.com/gtag/js?id='+GA); gtag('js',new Date()); gtag('config',GA,{anonymize_ip:true}); }
  function marketing(){ if(geladen.m||!hat('marketing'))return; geladen.m=true;
    gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted'});
    if(PX){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',PX);fbq('track','PageView');} }
  function pruefen(){ statistik(); marketing(); var q=warte; warte=[]; q.forEach(function(e){senden(e[0],e[1]);}); }
  var FB={view_item:'ViewContent',add_to_cart:'AddToCart',begin_checkout:'InitiateCheckout',purchase:'Purchase'};
  function senden(name,p){ var sent=false;
    if(geladen.s){gtag('event',name,p);sent=true;}
    if(geladen.m&&window.fbq&&FB[name]){fbq('track',FB[name],{value:p.value,currency:p.currency,content_type:'product',content_ids:(p.items||[]).map(function(i){return String(i.item_id);})});sent=true;}
    if(!sent) warte.push([name,p]); }
  window.hbsTrack=function(name,p){ senden(name,p||{}); };
  document.addEventListener('wp_listen_for_consent_change',pruefen);
  document.addEventListener('DOMContentLoaded',pruefen);
})();
</script>
		<?php
	}

	public static function ereignisse() {
		if ( ! self::aktiv() || ! function_exists( 'is_product' ) ) {
			return;
		}
		$ev = array();
		$w  = get_woocommerce_currency();
		if ( is_product() ) {
			$p = wc_get_product( get_queried_object_id() );
			if ( $p ) {
				$ev[] = array( 'view_item', array( 'currency' => $w, 'value' => (float) wc_get_price_to_display( $p ), 'items' => array( array( 'item_id' => $p->get_id(), 'item_name' => $p->get_name() ) ) ) );
			}
		}
		if ( is_checkout() && ! is_order_received_page() && WC()->cart ) {
			$ev[] = array( 'begin_checkout', array( 'currency' => $w, 'value' => (float) WC()->cart->get_total( 'edit' ), 'items' => self::artikel( WC()->cart->get_cart() ) ) );
		}
		if ( is_order_received_page() ) {
			$id = absint( get_query_var( 'order-received' ) );
			$o  = $id ? wc_get_order( $id ) : null;
			// phpcs:ignore WordPress.Security.NonceVerification
			if ( $o && isset( $_GET['key'] ) && hash_equals( $o->get_order_key(), sanitize_text_field( wp_unslash( $_GET['key'] ) ) ) && ! $o->get_meta( '_hbs_getrackt' ) ) {
				$items = array();
				foreach ( $o->get_items() as $it ) {
					$items[] = array( 'item_id' => $it->get_product_id(), 'item_name' => $it->get_name(), 'quantity' => $it->get_quantity(), 'price' => (float) $o->get_item_total( $it, true ) );
				}
				$ev[] = array( 'purchase', array( 'transaction_id' => $o->get_order_number(), 'currency' => $o->get_currency(), 'value' => (float) $o->get_total(), 'tax' => (float) $o->get_total_tax(), 'shipping' => (float) $o->get_shipping_total(), 'items' => $items ) );
				$o->update_meta_data( '_hbs_getrackt', 1 );
				$o->save();
			}
		}
		if ( $ev ) {
			echo '<script>(function(){var e=' . wp_json_encode( $ev ) . ';e.forEach(function(x){window.hbsTrack&&window.hbsTrack(x[0],x[1]);});})();</script>';
		}
	}

	private static function artikel( $cart ) {
		$out = array();
		foreach ( $cart as $it ) {
			$out[] = array( 'item_id' => $it['product_id'], 'item_name' => $it['data']->get_name(), 'quantity' => $it['quantity'], 'price' => (float) $it['data']->get_price() );
		}
		return $out;
	}
}
