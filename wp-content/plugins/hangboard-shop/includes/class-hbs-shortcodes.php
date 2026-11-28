<?php
/**
 * Shortcodes:
 *   [hangboard_konfigurator]  Konfigurator (normalerweise automatisch auf der Produktseite)
 *   [hb_vorlagen]             Karten mit Startbrettern, verlinken in den Konfigurator
 *   [hb_befestigung]          Befestigungs-Sets aus der Kategorie "befestigung"
 *   [hb_newsletter]           Newsletter-Formular (Shortcode aus den Einstellungen)
 *   [hb_kontakt]              Schlichtes Kontaktformular (Nonce + Honeypot, schickt an Admin-E-Mail)
 *   [hb_firma feld="email"]   Einzelne Firmenangabe aus den Einstellungen
 *
 * @package HangboardShop
 */

defined( 'ABSPATH' ) || exit;

class HBS_Shortcodes {

	public static function init() {
		add_shortcode( 'hangboard_konfigurator', array( __CLASS__, 'konfigurator' ) );
		add_shortcode( 'hb_vorlagen', array( __CLASS__, 'vorlagen' ) );
		add_shortcode( 'hb_befestigung', array( __CLASS__, 'befestigung' ) );
		add_shortcode( 'hb_newsletter', array( __CLASS__, 'newsletter' ) );
		add_shortcode( 'hb_kontakt', array( __CLASS__, 'kontakt' ) );
		add_shortcode( 'hb_firma', array( __CLASS__, 'firma' ) );
		add_action( 'init', array( __CLASS__, 'kontakt_senden' ) );
		add_action( 'wp_enqueue_scripts', array( __CLASS__, 'assets_registrieren' ) );
	}

	public static function assets_registrieren() {
		$v = HBS_VERSION;
		wp_register_style( 'hbs-konfigurator', HBS_URL . 'assets/css/konfigurator.css', array(), $v );
		wp_register_script( 'hbs-core', HBS_URL . 'assets/js/konfigurator-core.js', array(), $v, true );
		wp_register_script( 'hbs-konfigurator', HBS_URL . 'assets/js/konfigurator.js', array( 'hbs-core' ), $v, true );
	}

	/** Sets (Produkte der Kategorie "befestigung"). */
	public static function sets() {
		if ( ! function_exists( 'wc_get_products' ) ) {
			return array();
		}
		return wc_get_products(
			array(
				'status'   => 'publish',
				'category' => array( 'befestigung' ),
				'limit'    => 12,
				'orderby'  => 'menu_order',
				'order'    => 'ASC',
			)
		);
	}

	public static function konfigurator( $atts = array() ) {
		$atts = shortcode_atts( array( 'produkt' => 0 ), $atts );
		$pid  = $atts['produkt'] ? (int) $atts['produkt'] : HBS::produkt_id();
		$p    = $pid && function_exists( 'wc_get_product' ) ? wc_get_product( $pid ) : null;
		if ( ! $p ) {
			return current_user_can( 'manage_options' ) ? '<p><strong>Konfigurator:</strong> Kein Produkt mit Häkchen „Hangboard-Konfigurator“ gefunden.</p>' : '';
		}
		$e    = HBS::einst();
		$sets = array();
		foreach ( self::sets() as $s ) {
			$bild   = wp_get_attachment_image_url( $s->get_image_id(), 'thumbnail' );
			$sets[] = array(
				'id'    => $s->get_id(),
				'name'  => $s->get_name(),
				'text'  => wp_strip_all_tags( $s->get_short_description() ),
				'preis' => (float) wc_get_price_to_display( $s ),
				'bild'  => $bild ? $bild : '',
				'url'   => get_permalink( $s->get_id() ),
			);
		}
		wp_enqueue_style( 'hbs-konfigurator' );
		wp_enqueue_script( 'hbs-konfigurator' );
		wp_localize_script(
			'hbs-konfigurator',
			'HBS_DATEN',
			array(
				'cfg'        => HBS_Konfiguration::js_cfg( $e ),
				'vorlagen'   => HBS::vorlagen(),
				'sets'       => $sets,
				'produkt'    => $pid,
				'aktion'     => get_permalink( $pid ),
				'lieferzeit' => $e['lieferzeit'],
				'drei_d'     => HBS_URL . 'assets/js/konfigurator-3d.js?ver=' . HBS_VERSION,
				'admin'      => current_user_can( 'edit_shop_orders' ),
				'waehrung'   => get_woocommerce_currency(),
				'steuer'     => wc_prices_include_tax() ? 'inkl. MwSt.' : 'zzgl. MwSt.',
				'versand'    => function_exists( 'wc_get_page_permalink' ) ? self::versand_link() : '',
			)
		);
		ob_start();
		include HBS_PFAD . 'templates/konfigurator.php';
		return ob_get_clean();
	}

	private static function versand_link() {
		$seite = get_page_by_path( 'versand-und-zahlung' );
		return $seite ? get_permalink( $seite ) : '';
	}

	public static function vorlagen() {
		$pid = HBS::produkt_id();
		if ( ! $pid ) {
			return '';
		}
		$e   = HBS::einst();
		$url = get_permalink( $pid );
		$o   = '<div class="hb-vorlagen">';
		foreach ( HBS::vorlagen() as $v ) {
			$r      = HBS_Konfiguration::pruefe( $v['zustand'], $e );
			$preis  = $r['zustand'] ? HBS_Konfiguration::preis( $r['zustand'], $e ) : 0;
			$skizze = $r['zustand'] ? HBS_Shop::skizze( $r['zustand'], 560 ) : '';
			$b      = $v['zustand']['brett'];
			$o     .= sprintf(
				'<a class="hb-vorlage" href="%1$s"><span class="hb-vorlage__bild">%2$s</span><span class="hb-vorlage__kopf"><span class="hb-vorlage__titel">%3$s</span><span class="hb-vorlage__preis">%4$s</span></span><span class="hb-vorlage__unter">%5$s</span><span class="hb-vorlage__text">%6$s</span><span class="hb-vorlage__daten">%7$s</span><span class="hb-vorlage__cta">Im Konfigurator anpassen <span aria-hidden="true">→</span></span></a>',
				esc_url( add_query_arg( 'vorlage', $v['key'], $url ) ),
				$skizze, // phpcs:ignore WordPress.Security.EscapeOutput
				esc_html( $v['titel'] ),
				$v['zustand']['elemente'] ? 'ab ' . wp_strip_all_tags( wc_price( $preis ) ) : '',
				esc_html( $v['untertitel'] ),
				esc_html( $v['text'] ),
				esc_html( sprintf( '%d × %d × %d mm · %s · %d Griffe', $b['laenge_x'], $b['hoehe_y'], $b['dicke_z'], $b['material'], count( $v['zustand']['elemente'] ) ) )
			);
		}
		return $o . '</div>';
	}

	public static function befestigung() {
		$sets = self::sets();
		if ( ! $sets ) {
			return current_user_can( 'manage_options' ) ? '<p>Noch keine Produkte in der Kategorie „befestigung“.</p>' : '';
		}
		$o = '<div class="hb-sets">';
		foreach ( $sets as $s ) {
			$o .= sprintf(
				'<article class="hb-set"><a class="hb-set__bild" href="%1$s">%2$s</a><div class="hb-set__inhalt"><h3 class="hb-set__titel"><a href="%1$s">%3$s</a></h3><div class="hb-set__text">%4$s</div><div class="hb-set__fuss"><span class="hb-set__preis">%5$s</span><a class="hb-set__mehr" href="%1$s">Details <span aria-hidden="true">→</span></a></div></div></article>',
				esc_url( get_permalink( $s->get_id() ) ),
				$s->get_image( 'woocommerce_thumbnail' ), // phpcs:ignore WordPress.Security.EscapeOutput
				esc_html( $s->get_name() ),
				wp_kses_post( wpautop( $s->get_short_description() ) ),
				wp_kses_post( $s->get_price_html() )
			);
		}
		return $o . '</div>';
	}

	public static function newsletter() {
		$code = HBS::einst()['newsletter_code'];
		if ( ! $code ) {
			return current_user_can( 'manage_options' ) ? '<p class="hb-admin-hinweis">Newsletter: Unter WooCommerce → Hangboard → Marketing den Formular-Shortcode eintragen (z. B. MailPoet). Besucher sehen diesen Hinweis nicht.</p>' : '';
		}
		return '<div class="hb-newsletter-form">' . do_shortcode( $code ) . '</div>';
	}

	public static function firma( $atts ) {
		$atts = shortcode_atts( array( 'feld' => 'firma' ), $atts );
		$e    = HBS::einst();
		$v    = isset( $e[ $atts['feld'] ] ) && is_string( $e[ $atts['feld'] ] ) ? $e[ $atts['feld'] ] : '';
		if ( '' === $v ) {
			return '<span class="hb-platzhalter">[' . esc_html( $atts['feld'] ) . ' in WooCommerce → Hangboard → Firma eintragen]</span>';
		}
		if ( 'email' === $atts['feld'] ) {
			return '<a href="mailto:' . esc_attr( antispambot( $v ) ) . '">' . esc_html( antispambot( $v ) ) . '</a>';
		}
		return esc_html( $v );
	}

	public static function kontakt() {
		$status = isset( $_GET['kontakt'] ) ? sanitize_key( $_GET['kontakt'] ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
		$o      = '';
		if ( 'danke' === $status ) {
			$o .= '<p class="hb-meldung hb-meldung--ok" role="status">Danke! Deine Nachricht ist angekommen. Wir melden uns in der Regel innerhalb von zwei Werktagen.</p>';
		} elseif ( 'fehler' === $status ) {
			$o .= '<p class="hb-meldung hb-meldung--fehler" role="alert">Das hat nicht geklappt. Bitte Name, E-Mail und Nachricht ausfüllen und die Datenschutzerklärung bestätigen.</p>';
		}
		$ds = get_privacy_policy_url();
		$o .= '<form class="hb-kontakt" method="post" action="' . esc_url( get_permalink() ) . '">';
		$o .= wp_nonce_field( 'hb_kontakt', '_hbk', true, false );
		$o .= '<input type="hidden" name="hb_kontakt" value="1">';
		$o .= '<div class="hb-feld hb-feld--hp" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>';
		$o .= '<div class="hb-felder"><p class="hb-feld"><label for="hbk-name">Name</label><input id="hbk-name" type="text" name="name" required autocomplete="name"></p>';
		$o .= '<p class="hb-feld"><label for="hbk-mail">E-Mail</label><input id="hbk-mail" type="email" name="email" required autocomplete="email"></p></div>';
		$o .= '<p class="hb-feld"><label for="hbk-betreff">Worum geht es?</label><select id="hbk-betreff" name="betreff"><option>Frage zum Konfigurator</option><option>Sonderwunsch / Sondergröße</option><option>Montage & Befestigung</option><option>Bestellung & Versand</option><option>Vereine, Hallen & Händler</option><option>Sonstiges</option></select></p>';
		$o .= '<p class="hb-feld"><label for="hbk-text">Nachricht</label><textarea id="hbk-text" name="nachricht" rows="6" required></textarea></p>';
		$o .= '<p class="hb-feld hb-feld--check"><label><input type="checkbox" name="datenschutz" value="1" required> Ich bin einverstanden, dass meine Angaben zur Beantwortung meiner Anfrage verarbeitet werden. Details in der ' . ( $ds ? '<a href="' . esc_url( $ds ) . '">Datenschutzerklärung</a>' : 'Datenschutzerklärung' ) . '.</label></p>';
		$o .= '<p><button type="submit" class="hb-button">Nachricht senden</button></p></form>';
		return $o;
	}

	public static function kontakt_senden() {
		if ( empty( $_POST['hb_kontakt'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			return;
		}
		$zurueck = wp_get_referer() ? wp_get_referer() : home_url( '/' );
		$zurueck = remove_query_arg( 'kontakt', $zurueck );
		if ( ! isset( $_POST['_hbk'] ) || ! wp_verify_nonce( sanitize_key( $_POST['_hbk'] ), 'hb_kontakt' ) ) {
			wp_safe_redirect( add_query_arg( 'kontakt', 'fehler', $zurueck ) );
			exit;
		}
		$p = wp_unslash( $_POST );
		if ( ! empty( $p['website'] ) ) { // Honeypot: Bots fuellen das versteckte Feld.
			wp_safe_redirect( add_query_arg( 'kontakt', 'danke', $zurueck ) );
			exit;
		}
		$name  = sanitize_text_field( $p['name'] ?? '' );
		$mail  = sanitize_email( $p['email'] ?? '' );
		$text  = sanitize_textarea_field( $p['nachricht'] ?? '' );
		$thema = sanitize_text_field( $p['betreff'] ?? '' );
		if ( ! $name || ! is_email( $mail ) || ! $text || empty( $p['datenschutz'] ) ) {
			wp_safe_redirect( add_query_arg( 'kontakt', 'fehler', $zurueck ) );
			exit;
		}
		// Einfache Drossel gegen Massenversand: max. 5 Nachrichten pro IP und Stunde.
		$ip_key = 'hbk_' . md5( isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '' );
		$anzahl = (int) get_transient( $ip_key );
		if ( $anzahl >= 5 ) {
			wp_safe_redirect( add_query_arg( 'kontakt', 'fehler', $zurueck ) );
			exit;
		}
		set_transient( $ip_key, $anzahl + 1, HOUR_IN_SECONDS );
		$an = HBS::einst()['email'] ? HBS::einst()['email'] : get_option( 'admin_email' );
		wp_mail(
			$an,
			'[' . get_bloginfo( 'name' ) . '] ' . $thema . ' – ' . $name,
			"Name: $name\nE-Mail: $mail\nThema: $thema\n\n$text\n",
			array( 'Reply-To: ' . $name . ' <' . $mail . '>' )
		);
		wp_safe_redirect( add_query_arg( 'kontakt', 'danke', $zurueck ) . '#kontakt' );
		exit;
	}
}
