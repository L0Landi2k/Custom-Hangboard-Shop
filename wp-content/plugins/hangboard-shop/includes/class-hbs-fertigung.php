<?php
/**
 * Fertigung im Backend: pro Bestellung .hop, Bestell-JSON und Fraesbahnen-Vorschau.
 *
 * - Box "Hangboard-Fertigung" in der Bestellansicht (HPOS und klassisch)
 * - Spalte "Fertigung" in der Bestellliste
 * - Sammelaktion "Fertigungsdateien (ZIP)"
 *
 * Die .hop wird beim Download frisch mit den AKTUELLEN Werkzeugeinstellungen erzeugt.
 *
 * @package HangboardShop
 */

defined( 'ABSPATH' ) || exit;

class HBS_Fertigung {

	public static function init() {
		add_action( 'add_meta_boxes', array( __CLASS__, 'box_anmelden' ), 10, 2 );
		add_action( 'admin_post_hbs_datei', array( __CLASS__, 'download' ) );
		foreach ( array( 'woocommerce_page_wc-orders', 'edit-shop_order' ) as $screen ) {
			add_filter( 'bulk_actions-' . $screen, array( __CLASS__, 'sammel_aktion' ) );
			add_filter( 'handle_bulk_actions-' . $screen, array( __CLASS__, 'sammel_zip' ), 10, 3 );
		}
		add_filter( 'manage_woocommerce_page_wc-orders_columns', array( __CLASS__, 'spalte' ) );
		add_action( 'manage_woocommerce_page_wc-orders_custom_column', array( __CLASS__, 'spalte_inhalt' ), 10, 2 );
		add_filter( 'manage_edit-shop_order_columns', array( __CLASS__, 'spalte' ) );
		add_action( 'manage_shop_order_posts_custom_column', array( __CLASS__, 'spalte_inhalt_legacy' ), 10, 2 );
	}

	/** Dateiname/Programmname: HB-<Bestellnummer>-<Position>. */
	public static function programmname( $bestellung, $pos ) {
		return HBS_Hops_Generator::ascii_text( 'HB-' . $bestellung->get_order_number() . '-' . $pos, 30 );
	}

	/** Alle Hangboard-Positionen einer Bestellung: [pos => [position, zustand]]. */
	public static function positionen( $bestellung ) {
		$out = array();
		$pos = 0;
		foreach ( $bestellung->get_items() as $position ) {
			$s = HBS_Shop::zustand_von( $position );
			if ( $s ) {
				$out[ ++$pos ] = array( $position, $s );
			}
		}
		return $out;
	}

	/** Erzeugt .hop fuer eine Position. Gibt [erg|null, fehler[]] zurueck. */
	public static function erzeuge( $bestellung, $pos, array $s ) {
		$cfg  = HBS_Konfiguration::werkzeug_cfg( HBS::einst() );
		$best = HBS_Konfiguration::bestellung( $s, $cfg, self::programmname( $bestellung, $pos ) );
		try {
			return array( HBS_Hops_Generator::erzeuge( $best, $cfg ), array(), $best, $cfg );
		} catch ( HBS_Pruef_Fehler $e ) {
			return array( null, $e->fehler ? $e->fehler : array( $e->getMessage() ), $best, $cfg );
		}
	}

	public static function box_anmelden( $post_type, $post_or_order ) {
		$screen = class_exists( \Automattic\WooCommerce\Internal\DataStores\Orders\CustomOrdersTableController::class ) && wc_get_container()->get( \Automattic\WooCommerce\Internal\DataStores\Orders\CustomOrdersTableController::class )->custom_orders_table_usage_is_enabled()
			? wc_get_page_screen_id( 'shop-order' )
			: 'shop_order';
		$bestellung = $post_or_order instanceof WC_Order ? $post_or_order : wc_get_order( $post_or_order instanceof WP_Post ? $post_or_order->ID : 0 );
		if ( ! $bestellung || ! self::positionen( $bestellung ) ) {
			return;
		}
		add_meta_box( 'hbs-fertigung', 'Hangboard-Fertigung', array( __CLASS__, 'box' ), $screen, 'normal', 'high' );
	}

	private static function url( $bestellung, $pos, $typ ) {
		return wp_nonce_url( admin_url( 'admin-post.php?action=hbs_datei&bestellung=' . $bestellung->get_id() . '&pos=' . $pos . '&typ=' . $typ ), 'hbs_datei_' . $bestellung->get_id() );
	}

	public static function box( $post_or_order ) {
		$bestellung = $post_or_order instanceof WC_Order ? $post_or_order : wc_get_order( $post_or_order->ID );
		echo '<style>.hbs-fb{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:16px;border-top:1px solid #dcdcde;padding:12px 0}.hbs-fb:first-of-type{border-top:0}.hbs-fb h4{margin:0 0 6px;font-size:14px}.hbs-fb ul{margin:6px 0 0 18px;list-style:disc}.hbs-ok{color:#2b7a4b;font-weight:600}.hbs-err{color:#b32d2e;font-weight:600}.hbs-fb .buttons{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.hbs-fb svg{max-width:100%;height:auto;background:#fff;border:1px solid #dcdcde}@media(max-width:900px){.hbs-fb{grid-template-columns:1fr}}</style>';
		echo '<p style="margin-top:0">Die .hop-Datei wird beim Herunterladen mit den aktuellen Werkzeugeinstellungen erzeugt. <strong>Immer erst in HOPS simulieren.</strong></p>';
		foreach ( self::positionen( $bestellung ) as $pos => $paar ) {
			list( $position, $s ) = $paar;
			list( $erg, $fehler ) = self::erzeuge( $bestellung, $pos, $s );
			$name = self::programmname( $bestellung, $pos );
			echo '<div class="hbs-fb"><div>';
			printf( '<h4>%s · %s × %d</h4>', esc_html( $name ), esc_html( $position->get_name() ), (int) $position->get_quantity() );
			echo '<p style="margin:0">';
			foreach ( HBS_Konfiguration::zusammenfassung( $s, HBS_Konfiguration::werkzeug_cfg( HBS::einst() ) ) as $k => $v ) {
				echo '<strong>' . esc_html( $k ) . ':</strong> ' . esc_html( $v ) . ' &nbsp; ';
			}
			echo '</p>';
			if ( $erg ) {
				echo '<p class="hbs-ok">Fräsprogramm OK (' . count( $erg['programm']->zeilen ) . ' Befehle)</p><ul>';
				foreach ( $erg['bericht'] as $z ) {
					echo '<li>' . esc_html( $z ) . '</li>';
				}
				echo '</ul>';
			} else {
				echo '<p class="hbs-err">Mit den aktuellen Werkzeugeinstellungen nicht fräsbar:</p><ul>';
				foreach ( $fehler as $z ) {
					echo '<li>' . esc_html( $z ) . '</li>';
				}
				echo '</ul>';
			}
			echo '<div class="buttons">';
			if ( $erg ) {
				printf( '<a class="button button-primary" href="%s">%s.hop herunterladen</a>', esc_url( self::url( $bestellung, $pos, 'hop' ) ), esc_html( $name ) );
				printf( '<a class="button" href="%s">Fräsbahnen (SVG)</a>', esc_url( self::url( $bestellung, $pos, 'svg' ) ) );
			}
			printf( '<a class="button" href="%s">Bestell-JSON</a>', esc_url( self::url( $bestellung, $pos, 'json' ) ) );
			if ( HBS::produkt_id() ) {
				printf( '<a class="button" target="_blank" rel="noopener" href="%s">Im Konfigurator ansehen</a>', esc_url( HBS::link_zu( $s ) ) );
			}
			echo '</div></div><div>' . HBS_Shop::skizze( $s, 320 ) . '</div></div>'; // phpcs:ignore WordPress.Security.EscapeOutput
		}
	}

	public static function download() {
		$id = isset( $_GET['bestellung'] ) ? absint( $_GET['bestellung'] ) : 0;
		check_admin_referer( 'hbs_datei_' . $id );
		if ( ! current_user_can( 'edit_shop_orders' ) ) {
			wp_die( 'Keine Berechtigung.' );
		}
		$bestellung = wc_get_order( $id );
		$pos        = isset( $_GET['pos'] ) ? absint( $_GET['pos'] ) : 0;
		$typ        = isset( $_GET['typ'] ) ? sanitize_key( $_GET['typ'] ) : 'hop';
		$alle       = $bestellung ? self::positionen( $bestellung ) : array();
		if ( ! isset( $alle[ $pos ] ) ) {
			wp_die( 'Position nicht gefunden.' );
		}
		list( $erg, $fehler, $best, $cfg ) = self::erzeuge( $bestellung, $pos, $alle[ $pos ][1] );
		$name = self::programmname( $bestellung, $pos );
		if ( 'json' === $typ ) {
			self::senden( $name . '.json', 'application/json', wp_json_encode( $best, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE ) . "\n" );
		}
		if ( ! $erg ) {
			wp_die( esc_html( 'Nicht fräsbar: ' . implode( ' · ', $fehler ) ) );
		}
		if ( 'svg' === $typ ) {
			self::senden( $name . '_vorschau.svg', 'image/svg+xml', HBS_Hops_Generator::svg_vorschau( $erg, $cfg ) );
		}
		self::senden( $name . '.hop', 'application/octet-stream', $erg['text'] );
	}

	private static function senden( $datei, $typ, $inhalt ) {
		nocache_headers();
		header( 'Content-Type: ' . $typ );
		header( 'Content-Disposition: attachment; filename="' . $datei . '"' );
		header( 'Content-Length: ' . strlen( $inhalt ) );
		echo $inhalt; // phpcs:ignore WordPress.Security.EscapeOutput
		exit;
	}

	public static function sammel_aktion( $aktionen ) {
		$aktionen['hbs_zip'] = 'Fertigungsdateien herunterladen (ZIP)';
		return $aktionen;
	}

	public static function sammel_zip( $redirect, $aktion, $ids ) {
		if ( 'hbs_zip' !== $aktion ) {
			return $redirect;
		}
		if ( ! current_user_can( 'edit_shop_orders' ) || ! class_exists( 'ZipArchive' ) ) {
			wp_die( 'ZIP nicht möglich (Berechtigung oder PHP-Erweiterung zip fehlt).' );
		}
		$tmp = wp_tempnam( 'hbs-fertigung' );
		$zip = new ZipArchive();
		$zip->open( $tmp, ZipArchive::OVERWRITE );
		$liste = "Bestellung;Position;Programm;Produkt;Menge;Status\r\n";
		foreach ( $ids as $id ) {
			$bestellung = wc_get_order( $id );
			if ( ! $bestellung ) {
				continue;
			}
			foreach ( self::positionen( $bestellung ) as $pos => $paar ) {
				list( $erg, $fehler, $best, $cfg ) = self::erzeuge( $bestellung, $pos, $paar[1] );
				$name = self::programmname( $bestellung, $pos );
				$zip->addFromString( $name . '/' . $name . '.json', wp_json_encode( $best, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE ) . "\n" );
				if ( $erg ) {
					$zip->addFromString( $name . '/' . $name . '.hop', $erg['text'] );
					$zip->addFromString( $name . '/' . $name . '_vorschau.svg', HBS_Hops_Generator::svg_vorschau( $erg, $cfg ) );
				} else {
					$zip->addFromString( $name . '/FEHLER.txt', implode( "\r\n", $fehler ) . "\r\n" );
				}
				$liste .= sprintf( "%s;%d;%s;%s;%d;%s\r\n", $bestellung->get_order_number(), $pos, $name, HBS_Hops_Generator::ascii_text( $paar[0]->get_name(), 60 ), $paar[0]->get_quantity(), $erg ? 'OK' : 'FEHLER' );
			}
		}
		$zip->addFromString( 'Fertigungsliste.csv', $liste );
		$zip->addFromString( 'LIESMICH.txt', "Jede .hop zuerst in HOPS simulieren. Neue Varianten zuerst in MDF fraesen.\r\nErzeugt mit Generator " . HBS_Hops_Generator::VERSION . ' am ' . wp_date( 'd.m.Y H:i' ) . "\r\n" );
		$zip->close();
		$inhalt = file_get_contents( $tmp );
		wp_delete_file( $tmp );
		self::senden( 'Fertigung-' . wp_date( 'Y-m-d-His' ) . '.zip', 'application/zip', $inhalt );
		return $redirect;
	}

	public static function spalte( $spalten ) {
		$neu = array();
		foreach ( $spalten as $k => $v ) {
			$neu[ $k ] = $v;
			if ( 'order_status' === $k ) {
				$neu['hbs_fertigung'] = 'Fertigung';
			}
		}
		return $neu;
	}

	public static function spalte_inhalt( $spalte, $bestellung ) {
		if ( 'hbs_fertigung' !== $spalte ) {
			return;
		}
		$bestellung = $bestellung instanceof WC_Order ? $bestellung : wc_get_order( $bestellung );
		$n          = $bestellung ? count( self::positionen( $bestellung ) ) : 0;
		echo $n ? esc_html( $n . ' × Hangboard' ) : '–';
	}

	public static function spalte_inhalt_legacy( $spalte, $post_id ) {
		self::spalte_inhalt( $spalte, wc_get_order( $post_id ) );
	}
}
