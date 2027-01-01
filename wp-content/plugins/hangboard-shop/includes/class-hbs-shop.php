<?php
/**
 * WooCommerce-Integration: Konfigurator auf der Produktseite, Warenkorb, Preis, Bestellung.
 *
 * Ablauf: Formular im Konfigurator schickt hbs_zustand (JSON) mit add-to-cart.
 * Server prueft (HBS_Konfiguration::pruefe = kompletter Generator), rechnet den Preis selbst
 * und speichert Zustand + Generator-Bestellung am Warenkorbeintrag und spaeter an der Bestellposition.
 *
 * @package HangboardShop
 */

defined( 'ABSPATH' ) || exit;

class HBS_Shop {

	const KEY = 'hbs';

	public static function init() {
		// Produkt-Backend: Haekchen "Hangboard-Konfigurator".
		add_action( 'woocommerce_product_options_general_product_data', array( __CLASS__, 'produkt_feld' ) );
		add_action( 'woocommerce_admin_process_product_object', array( __CLASS__, 'produkt_speichern' ) );

		// Produktseite.
		add_action( 'wp', array( __CLASS__, 'produktseite_umbauen' ) );
		add_filter( 'body_class', array( __CLASS__, 'body_class' ) );
		add_filter( 'woocommerce_product_add_to_cart_text', array( __CLASS__, 'button_text' ), 10, 2 );
		add_filter( 'woocommerce_product_add_to_cart_url', array( __CLASS__, 'button_url' ), 10, 2 );
		add_filter( 'woocommerce_product_supports', array( __CLASS__, 'kein_ajax' ), 10, 3 );
		add_filter( 'woocommerce_get_price_html', array( __CLASS__, 'ab_preis' ), 10, 2 );

		// Warenkorb.
		add_filter( 'woocommerce_add_to_cart_validation', array( __CLASS__, 'validieren' ), 10, 3 );
		add_filter( 'woocommerce_add_cart_item_data', array( __CLASS__, 'warenkorb_daten' ), 10, 2 );
		add_filter( 'woocommerce_add_cart_item', array( __CLASS__, 'preis_setzen_item' ), 20 );
		add_filter( 'woocommerce_get_cart_item_from_session', array( __CLASS__, 'aus_session' ), 20, 2 );
		add_action( 'woocommerce_before_calculate_totals', array( __CLASS__, 'preise_setzen' ), 20 );
		add_action( 'woocommerce_add_to_cart', array( __CLASS__, 'sets_hinzufuegen' ), 20, 6 );
		add_filter( 'woocommerce_get_item_data', array( __CLASS__, 'anzeige_daten' ), 10, 2 );
		add_filter( 'woocommerce_cart_item_thumbnail', array( __CLASS__, 'warenkorb_bild' ), 10, 2 );
		add_filter( 'woocommerce_add_to_cart_redirect', array( __CLASS__, 'nach_warenkorb' ), 10, 2 );
		add_filter( 'woocommerce_package_rates', array( __CLASS__, 'nur_kostenlos' ), 100 );
		add_action( 'template_redirect', array( __CLASS__, 'kurzlink' ), 1 );

		// Bestellung.
		add_action( 'woocommerce_checkout_create_order_line_item', array( __CLASS__, 'position_speichern' ), 10, 4 );
		add_filter( 'woocommerce_hidden_order_itemmeta', array( __CLASS__, 'meta_verstecken' ) );
		add_action( 'woocommerce_order_item_meta_end', array( __CLASS__, 'link_erneut' ), 10, 3 );
		add_filter( 'woocommerce_order_again_cart_item_data', array( __CLASS__, 'erneut_bestellen' ), 10, 3 );
	}

	/* ------------------------------------------------------------ Produkt-Backend */

	public static function produkt_feld() {
		echo '<div class="options_group">';
		woocommerce_wp_checkbox(
			array(
				'id'          => '_hbs_konfigurator',
				'label'       => 'Hangboard-Konfigurator',
				'description' => 'Produktseite zeigt den Konfigurator. Der Preis wird pro Konfiguration berechnet (WooCommerce → Hangboard). Der normale Preis oben gilt nur als „ab“-Preis für Listen und Google.',
			)
		);
		echo '</div>';
	}

	public static function produkt_speichern( $produkt ) {
		$an = isset( $_POST['_hbs_konfigurator'] ) ? 'yes' : 'no'; // phpcs:ignore WordPress.Security.NonceVerification
		$produkt->update_meta_data( '_hbs_konfigurator', $an );
		if ( 'yes' === $an ) {
			$e               = HBS::einst();
			$e['produkt_id'] = $produkt->get_id();
			update_option( HBS::OPTION, $e );
		}
	}

	/* ------------------------------------------------------------ Produktseite */

	public static function produktseite_umbauen() {
		if ( ! is_product() ) {
			return;
		}
		$id = get_queried_object_id();
		if ( ! HBS::ist_konfigurator_produkt( $id ) ) {
			return;
		}
		remove_action( 'woocommerce_before_single_product_summary', 'woocommerce_show_product_sale_flash', 10 );
		remove_action( 'woocommerce_before_single_product_summary', 'woocommerce_show_product_images', 20 );
		remove_all_actions( 'woocommerce_single_product_summary' );
		add_action( 'woocommerce_single_product_summary', array( __CLASS__, 'konfigurator_ausgeben' ), 5 );
		remove_action( 'woocommerce_after_single_product_summary', 'woocommerce_upsell_display', 15 );
		remove_action( 'woocommerce_after_single_product_summary', 'woocommerce_output_related_products', 20 );
	}

	public static function body_class( $klassen ) {
		if ( function_exists( 'is_product' ) && is_product() && HBS::ist_konfigurator_produkt( get_queried_object_id() ) ) {
			$klassen[] = 'hbs-konfigurator-seite';
		}
		return $klassen;
	}

	public static function konfigurator_ausgeben() {
		echo HBS_Shortcodes::konfigurator( array( 'produkt' => get_the_ID() ) ); // phpcs:ignore WordPress.Security.EscapeOutput
	}

	public static function button_text( $text, $produkt ) {
		return HBS::ist_konfigurator_produkt( $produkt ) ? 'Jetzt gestalten' : $text;
	}

	public static function button_url( $url, $produkt ) {
		return HBS::ist_konfigurator_produkt( $produkt ) ? get_permalink( $produkt->get_id() ) : $url;
	}

	public static function kein_ajax( $unterstuetzt, $feature, $produkt ) {
		if ( 'ajax_add_to_cart' === $feature && HBS::ist_konfigurator_produkt( $produkt ) ) {
			return false;
		}
		return $unterstuetzt;
	}

	public static function ab_preis( $html, $produkt ) {
		if ( HBS::ist_konfigurator_produkt( $produkt ) && ! is_admin() && '' !== $produkt->get_price() ) {
			return '<span class="hbs-ab">ab</span> ' . wc_price( wc_get_price_to_display( $produkt ) );
		}
		return $html;
	}

	/* ------------------------------------------------------------ Warenkorb */

	private static $letzte_pruefung = null;

	public static function validieren( $ok, $produkt_id, $menge ) {
		if ( ! HBS::ist_konfigurator_produkt( $produkt_id ) ) {
			return $ok;
		}
		// phpcs:ignore WordPress.Security.NonceVerification
		$roh = isset( $_REQUEST['hbs_zustand'] ) ? wp_unslash( $_REQUEST['hbs_zustand'] ) : '';
		if ( '' === $roh ) {
			wc_add_notice( 'Bitte gestalte dein Hangboard im Konfigurator und lege es von dort in den Warenkorb.', 'error' );
			return false;
		}
		if ( strlen( $roh ) > 20000 ) {
			wc_add_notice( 'Die Konfiguration ist zu groß.', 'error' );
			return false;
		}
		$r = HBS_Konfiguration::pruefe( $roh, HBS::einst() );
		if ( ! $r['ok'] ) {
			wc_add_notice( 'So können wir das Brett leider nicht fräsen: ' . implode( ' · ', array_map( 'esc_html', array_slice( $r['fehler'], 0, 5 ) ) ), 'error' );
			return false;
		}
		self::$letzte_pruefung = $r;
		return $ok;
	}

	public static function warenkorb_daten( $daten, $produkt_id ) {
		if ( ! HBS::ist_konfigurator_produkt( $produkt_id ) || ! self::$letzte_pruefung ) {
			return $daten;
		}
		$r                   = self::$letzte_pruefung;
		self::$letzte_pruefung = null;
		$daten[ self::KEY ]  = array(
			'zustand' => $r['zustand'],
			'preis'   => HBS_Konfiguration::preis( $r['zustand'], HBS::einst() ),
			'hash'    => md5( wp_json_encode( $r['zustand'] ) ),
		);
		return $daten;
	}

	public static function preis_setzen_item( $item ) {
		if ( isset( $item[ self::KEY ]['zustand'] ) ) {
			$e = HBS::einst();
			$item['data']->set_price( HBS_Konfiguration::preis( $item[ self::KEY ]['zustand'], $e ) );
			// Gewicht fuer gewichtsbasierte Versandregeln (WooCommerce rechnet in der eingestellten Einheit).
			$kg = HBS_Konfiguration::gewicht( $item[ self::KEY ]['zustand'], $e );
			$item['data']->set_weight( round( function_exists( 'wc_get_weight' ) ? wc_get_weight( $kg, get_option( 'woocommerce_weight_unit', 'kg' ), 'kg' ) : $kg, 2 ) );
		}
		return $item;
	}

	public static function aus_session( $item, $werte ) {
		if ( isset( $werte[ self::KEY ] ) ) {
			$item[ self::KEY ] = $werte[ self::KEY ];
		}
		return self::preis_setzen_item( $item );
	}

	public static function preise_setzen( $cart ) {
		if ( did_action( 'woocommerce_before_calculate_totals' ) > 20 ) {
			return;
		}
		foreach ( $cart->get_cart() as $item ) {
			self::preis_setzen_item( $item );
		}
	}

	private static $sets_laufen = false;

	/** Ausgewaehlte Befestigungs-Sets zusammen mit dem Brett in den Warenkorb legen. */
	public static function sets_hinzufuegen( $key, $produkt_id, $menge, $var_id, $variation, $daten ) {
		if ( self::$sets_laufen || ! isset( $daten[ self::KEY ] ) ) {
			return;
		}
		// phpcs:ignore WordPress.Security.NonceVerification
		$sets = isset( $_REQUEST['hbs_sets'] ) ? array_map( 'absint', (array) wp_unslash( $_REQUEST['hbs_sets'] ) ) : array();
		self::$sets_laufen = true;
		foreach ( array_unique( array_filter( $sets ) ) as $sid ) {
			$p = wc_get_product( $sid );
			if ( $p && $p->is_purchasable() && $p->is_in_stock() && ! HBS::ist_konfigurator_produkt( $p ) && has_term( 'befestigung', 'product_cat', $sid ) ) {
				WC()->cart->add_to_cart( $sid, 1 );
			}
		}
		self::$sets_laufen = false;
		// Aus dem Warenkorb heraus bearbeitet: altes Board ersetzen statt ein zweites hinzuzufügen.
		// phpcs:ignore WordPress.Security.NonceVerification
		$alt = isset( $_REQUEST['hbs_ersetze'] ) ? sanitize_text_field( wp_unslash( $_REQUEST['hbs_ersetze'] ) ) : '';
		if ( $alt && $alt !== $key && isset( WC()->cart->cart_contents[ $alt ][ self::KEY ] ) ) {
			WC()->cart->remove_cart_item( $alt );
			wc_add_notice( 'Dein geändertes Board ersetzt das bisherige im Warenkorb.', 'success' );
		}
	}

	public static function anzeige_daten( $daten, $item ) {
		if ( ! isset( $item[ self::KEY ]['zustand'] ) ) {
			return $daten;
		}
		$e   = HBS::einst();
		$cfg = HBS_Konfiguration::werkzeug_cfg( $e );
		foreach ( HBS_Konfiguration::zusammenfassung( $item[ self::KEY ]['zustand'], $cfg ) as $k => $v ) {
			$daten[] = array(
				'key'   => $k,
				'value' => $v,
			);
		}
		$daten[] = array(
			'key'   => 'Gewicht',
			'value' => HBS_Konfiguration::gewicht_text( HBS_Konfiguration::gewicht( $item[ self::KEY ]['zustand'], $e, $cfg ) ),
		);
		return $daten;
	}

	public static function warenkorb_bild( $bild, $item ) {
		if ( isset( $item[ self::KEY ]['zustand'] ) ) {
			return '<span class="hbs-thumb">' . self::skizze( $item[ self::KEY ]['zustand'], 120 ) . '</span>';
		}
		return $bild;
	}

	public static function nach_warenkorb( $url, $produkt = null ) {
		// phpcs:ignore WordPress.Security.NonceVerification
		if ( isset( $_REQUEST['hbs_zustand'] ) && ! wc_notice_count( 'error' ) ) {
			return wc_get_cart_url();
		}
		return $url;
	}

	/** Kleine SVG-Skizze des Bretts (Warenkorb, Backend). */
	public static function skizze( array $s, $breite = 160 ) {
		$b   = $s['brett'];
		$dx  = (float) $b['laenge_x'];
		$dy  = (float) $b['hoehe_y'];
		$mat = '#d9b68a';
		foreach ( HBS::einst()['materialien'] as $m ) {
			if ( $m['name'] === $b['material'] ) {
				$mat = $m['farbe'];
			}
		}
		$o = sprintf( '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 %s %s" width="%d" role="img" aria-label="Skizze %s × %s mm"><rect x="0" y="0" width="%s" height="%s" rx="3" fill="%s" stroke="#3b2a1a" stroke-width="2"/>', $dx + 8, $dy + 8, (int) $breite, esc_attr( $dx ), esc_attr( $dy ), $dx, $dy, esc_attr( $mat ) );
		if ( ! empty( $s['griffkante'] ) ) {
			$o .= sprintf( '<rect x="0" y="0" width="%s" height="10" fill="#fff" fill-opacity=".35"/>', $dx );
		}
		foreach ( $s['elemente'] as $e ) {
			$o .= sprintf( '<rect x="%s" y="%s" width="%s" height="%s" rx="%s" fill="#4a3220"/>', $e['x'] - $e['breite'] / 2, $dy - $e['y'] - $e['hoehe'] / 2, $e['breite'], $e['hoehe'], min( $e['eckradius'], $e['breite'] / 2, $e['hoehe'] / 2 ) );
		}
		return $o . '</svg>';
	}

	/* ------------------------------------------------------------ Bestellung */

	public static function position_speichern( $position, $key, $werte, $bestellung ) {
		if ( ! isset( $werte[ self::KEY ]['zustand'] ) ) {
			return;
		}
		$s = $werte[ self::KEY ]['zustand'];
		foreach ( HBS_Konfiguration::zusammenfassung( $s, HBS_Konfiguration::werkzeug_cfg( HBS::einst() ) ) as $k => $v ) {
			$position->add_meta_data( $k, $v, true );
		}
		$position->add_meta_data( '_hbs_zustand', wp_json_encode( $s ), true );
		$position->add_meta_data( '_hbs_generator', HBS_Hops_Generator::VERSION, true );
	}

	public static function meta_verstecken( $keys ) {
		$keys[] = '_hbs_zustand';
		$keys[] = '_hbs_generator';
		return $keys;
	}

	/** Zustand einer Bestellposition (oder null). */
	public static function zustand_von( $position ) {
		$j = $position->get_meta( '_hbs_zustand', true );
		$s = $j ? json_decode( $j, true ) : null;
		return is_array( $s ) ? $s : null;
	}

	public static function link_erneut( $item_id, $position, $bestellung ) {
		$s = self::zustand_von( $position );
		if ( $s && HBS::produkt_id() ) {
			printf( '<p class="hbs-erneut"><a href="%s">Diese Konfiguration im Konfigurator öffnen</a></p>', esc_url( HBS::link_zu( $s ) ) );
		}
	}

	public static function erneut_bestellen( $daten, $position, $bestellung ) {
		$s = self::zustand_von( $position );
		if ( $s ) {
			$r = HBS_Konfiguration::pruefe( $s, HBS::einst() );
			if ( $r['ok'] ) {
				$_REQUEST['hbs_zustand'] = wp_slash( wp_json_encode( $s ) ); // Damit die Validierung greift.
				self::$letzte_pruefung   = $r;
				$daten[ self::KEY ]      = array(
					'zustand' => $r['zustand'],
					'preis'   => HBS_Konfiguration::preis( $r['zustand'], HBS::einst() ),
					'hash'    => md5( wp_json_encode( $r['zustand'] ) ),
				);
			}
		}
		return $daten;
	}

	/** Ist kostenloser Versand erreicht, die bezahlte Option ausblenden (sonst wählt man sie versehentlich). */
	public static function nur_kostenlos( $rates ) {
		$frei = array_filter( $rates, static function ( $r ) { return 'free_shipping' === $r->get_method_id(); } );
		return $frei ? $frei : $rates;
	}

	/** Kurze Adresse für Werbung und Social Media: /konfigurator/ → Konfigurator-Produkt (Parameter bleiben erhalten). */
	public static function kurzlink() {
		if ( ! is_404() ) {
			return;
		}
		$pfad = trim( (string) wp_parse_url( isset( $_SERVER['REQUEST_URI'] ) ? wp_unslash( $_SERVER['REQUEST_URI'] ) : '', PHP_URL_PATH ), '/' ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
		$id   = HBS::produkt_id();
		if ( in_array( $pfad, array( 'konfigurator', 'gestalten' ), true ) && $id ) {
			$ziel = get_permalink( $id );
			if ( ! empty( $_SERVER['QUERY_STRING'] ) ) {
				$ziel .= '?' . sanitize_text_field( wp_unslash( $_SERVER['QUERY_STRING'] ) );
			}
			wp_safe_redirect( $ziel, 301 );
			exit;
		}
	}
}
