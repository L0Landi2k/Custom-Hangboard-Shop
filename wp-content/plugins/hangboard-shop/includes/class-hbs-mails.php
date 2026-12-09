<?php
/**
 * Kundenkommunikation nach dem Kauf.
 *
 * - Bestellstatus „In Fertigung“ (+ Sammelaktion) und Mail „Wir fertigen dein Hangboard“
 * - Vorschaubild des eigenen Boards in allen Bestell-Mails (PNG, weil Mailprogramme kein SVG zeigen)
 * - Bitte um Bewertung X Tage nach „Fertiggestellt“, NUR mit Einwilligung an der Kasse
 *   (Bewertungsbitten gelten rechtlich als Werbung, deshalb Opt-in-Häkchen, standardmäßig aus)
 * - Lieferzeit-Hinweis und Board-Übersicht im Warenkorb und an der Kasse
 *
 * Die Mails lassen sich wie alle WooCommerce-Mails unter WooCommerce → Einstellungen → E-Mails
 * an- und ausschalten und im Text anpassen.
 *
 * @package HangboardShop
 */

defined( 'ABSPATH' ) || exit;

class HBS_Mails {

	const STATUS          = 'in-fertigung';
	const META_BEWERTUNG  = '_hbs_bewertung_ok';
	const FELD_BEWERTUNG  = 'hbs/bewertung';
	const AKTION          = 'hbs_bewertung_senden';

	private static $in_mail = false;

	public static function init() {
		// Status "In Fertigung".
		add_action( 'init', array( __CLASS__, 'status_registrieren' ) );
		add_filter( 'wc_order_statuses', array( __CLASS__, 'status_liste' ) );
		add_filter( 'woocommerce_order_is_paid_statuses', array( __CLASS__, 'bezahlt_status' ) );
		add_filter( 'woocommerce_reports_order_statuses', array( __CLASS__, 'bezahlt_status' ) );
		add_filter( 'woocommerce_valid_order_statuses_for_order_again', array( __CLASS__, 'bezahlt_status' ) );
		foreach ( array( 'woocommerce_page_wc-orders', 'edit-shop_order' ) as $screen ) {
			add_filter( 'bulk_actions-' . $screen, array( __CLASS__, 'sammel_aktion' ), 20 );
		}
		add_filter( 'woocommerce_admin_order_actions', array( __CLASS__, 'listen_knopf' ), 10, 2 );

		// Mails.
		add_filter( 'woocommerce_email_classes', array( __CLASS__, 'mail_klassen' ) );
		add_filter( 'woocommerce_email_actions', array( __CLASS__, 'mail_aktionen' ) );
		add_action( 'woocommerce_email_before_order_table', array( __CLASS__, 'mail_start' ), 1 );
		add_action( 'woocommerce_email_after_order_table', array( __CLASS__, 'mail_ende' ), 99 );
		add_action( 'woocommerce_order_item_meta_end', array( __CLASS__, 'mail_vorschau' ), 5, 4 );

		// Bewertung: Einwilligung an der Kasse (Block-Kasse und klassische Kasse), Versand per Zeitplan.
		add_action( 'woocommerce_init', array( __CLASS__, 'kassenfeld_registrieren' ) );
		add_action( 'woocommerce_review_order_before_submit', array( __CLASS__, 'kassenfeld_klassisch' ) );
		add_action( 'woocommerce_checkout_create_order', array( __CLASS__, 'kassenfeld_speichern' ), 10, 2 );
		add_action( 'woocommerce_order_status_completed', array( __CLASS__, 'bewertung_planen' ) );
		add_action( self::AKTION, array( __CLASS__, 'bewertung_senden' ) );

		// Warenkorb und Kasse (Blöcke und klassisch): Boards mit Skizze, Bearbeiten-Link, Lieferzeit.
		add_filter( 'render_block_woocommerce/cart', array( __CLASS__, 'nach_warenkorb_block' ), 10, 2 );
		add_filter( 'render_block_woocommerce/checkout', array( __CLASS__, 'nach_kasse_block' ), 10, 2 );
		add_action( 'woocommerce_after_cart_table', array( __CLASS__, 'warenkorb_box_echo' ) );
		add_action( 'woocommerce_review_order_before_payment', array( __CLASS__, 'kasse_box_echo' ) );
		add_filter( 'woocommerce_store_api_cart_item_images', array( __CLASS__, 'block_bild' ), 10, 3 );
	}

	/* ------------------------------------------------------------ Status */

	public static function status_registrieren() {
		register_post_status(
			'wc-' . self::STATUS,
			array(
				'label'                     => 'In Fertigung',
				'public'                    => false,
				'exclude_from_search'       => false,
				'show_in_admin_all_list'    => true,
				'show_in_admin_status_list' => true,
				/* translators: %s: Anzahl */
				'label_count'               => _n_noop( 'In Fertigung <span class="count">(%s)</span>', 'In Fertigung <span class="count">(%s)</span>', 'hangboard-shop' ),
			)
		);
	}

	public static function status_liste( $liste ) {
		$neu = array();
		foreach ( $liste as $k => $v ) {
			$neu[ $k ] = $v;
			if ( 'wc-processing' === $k ) {
				$neu[ 'wc-' . self::STATUS ] = 'In Fertigung';
			}
		}
		if ( ! isset( $neu[ 'wc-' . self::STATUS ] ) ) {
			$neu[ 'wc-' . self::STATUS ] = 'In Fertigung';
		}
		return $neu;
	}

	public static function bezahlt_status( $liste ) {
		$liste[] = self::STATUS;
		return array_values( array_unique( $liste ) );
	}

	public static function sammel_aktion( $aktionen ) {
		$aktionen[ 'mark_' . self::STATUS ] = 'Status ändern zu „In Fertigung“ (Kunde bekommt eine Mail)';
		return $aktionen;
	}

	public static function listen_knopf( $aktionen, $bestellung ) {
		if ( $bestellung->has_status( 'processing' ) ) {
			$aktionen[ self::STATUS ] = array(
				'url'    => wp_nonce_url( admin_url( 'admin-ajax.php?action=woocommerce_mark_order_status&status=' . self::STATUS . '&order_id=' . $bestellung->get_id() ), 'woocommerce-mark-order-status' ),
				'name'   => 'In Fertigung',
				'action' => self::STATUS,
			);
		}
		return $aktionen;
	}

	/* ------------------------------------------------------------ Mails */

	public static function mail_klassen( $klassen ) {
		require_once HBS_PFAD . 'includes/class-hbs-mail-klassen.php';
		$klassen['HBS_Mail_Fertigung'] = new HBS_Mail_Fertigung();
		$klassen['HBS_Mail_Bewertung'] = new HBS_Mail_Bewertung();
		return $klassen;
	}

	public static function mail_aktionen( $aktionen ) {
		$aktionen[] = 'woocommerce_order_status_processing_to_' . self::STATUS;
		$aktionen[] = 'woocommerce_order_status_on-hold_to_' . self::STATUS;
		$aktionen[] = 'woocommerce_order_status_pending_to_' . self::STATUS;
		return $aktionen;
	}

	public static function mail_start() {
		self::$in_mail = true;
	}

	public static function mail_ende() {
		self::$in_mail = false;
	}

	/** Vorschaubild des Boards unter der Position, nur in HTML-Mails. */
	public static function mail_vorschau( $item_id, $position, $bestellung, $plain = false ) {
		if ( ! self::$in_mail || $plain ) {
			return;
		}
		$s = HBS_Shop::zustand_von( $position );
		if ( ! $s ) {
			return;
		}
		$url = self::vorschau_png( $s );
		if ( $url ) {
			printf( '<div style="margin:10px 0 4px"><img src="%s" width="280" alt="Skizze deines Hangboards" style="display:block;width:280px;max-width:100%%;height:auto;border-radius:6px"></div>', esc_url( $url ) );
		}
	}

	/**
	 * PNG-Skizze des Bretts in uploads/hbs-vorschau/ (wird einmal erzeugt, dann wiederverwendet).
	 * Dateiname = Hash der Konfiguration mit Salt, nicht erratbar. Gibt '' zurück, wenn GD fehlt.
	 */
	public static function vorschau_png( array $s ) {
		if ( ! function_exists( 'imagecreatetruecolor' ) ) {
			return '';
		}
		$up = wp_upload_dir();
		if ( ! empty( $up['error'] ) ) {
			return '';
		}
		$name = substr( wp_hash( wp_json_encode( $s ), 'nonce' ), 0, 24 ) . '.png';
		$dir  = trailingslashit( $up['basedir'] ) . 'hbs-vorschau';
		$url  = trailingslashit( $up['baseurl'] ) . 'hbs-vorschau/' . $name;
		if ( file_exists( $dir . '/' . $name ) ) {
			return $url;
		}
		if ( ! wp_mkdir_p( $dir ) ) {
			return '';
		}
		$png = self::zeichne_png( $s, 1120 );
		if ( ! $png || false === file_put_contents( $dir . '/' . $name, $png ) ) { // phpcs:ignore WordPress.WP.AlternativeFunctions
			return '';
		}
		return $url;
	}

	/** Zeichnet die Skizze mit GD und gibt die PNG-Bytes zurück. */
	public static function zeichne_png( array $s, $breite_px = 1120 ) {
		$b    = $s['brett'];
		$rand = 24;
		$k    = ( $breite_px - 2 * $rand ) / max( 1, (float) $b['laenge_x'] );
		$hoch = (int) round( $b['hoehe_y'] * $k + 2 * $rand );
		$im   = imagecreatetruecolor( $breite_px, $hoch );
		$hex  = function ( $h ) use ( $im ) {
			$h = ltrim( (string) $h, '#' );
			if ( 6 !== strlen( $h ) ) {
				$h = 'd9b68a';
			}
			return imagecolorallocate( $im, hexdec( substr( $h, 0, 2 ) ), hexdec( substr( $h, 2, 2 ) ), hexdec( substr( $h, 4, 2 ) ) );
		};
		$farbe = '#d9b68a';
		foreach ( HBS::einst()['materialien'] as $m ) {
			if ( $m['name'] === $b['material'] ) {
				$farbe = $m['farbe'];
			}
		}
		imagefill( $im, 0, 0, $hex( '#f6f2ea' ) );
		$x0 = $rand;
		$y0 = $rand;
		$x1 = (int) round( $rand + $b['laenge_x'] * $k );
		$y1 = (int) round( $rand + $b['hoehe_y'] * $k );
		self::rundrechteck( $im, $x0 + 3, $y0 + 5, $x1 + 3, $y1 + 5, 6, imagecolorallocatealpha( $im, 0, 0, 0, 105 ) );
		self::rundrechteck( $im, $x0, $y0, $x1, $y1, 6, $hex( $farbe ) );
		// Leichte Maserung.
		$maser = imagecolorallocatealpha( $im, 60, 35, 10, 112 );
		for ( $y = $y0 + 9; $y < $y1 - 4; $y += 11 ) {
			imageline( $im, $x0 + 4, $y, $x1 - 4, $y + ( ( $y / 11 ) % 3 ) - 1, $maser );
		}
		if ( ! empty( $s['griffkante'] ) ) {
			imagefilledrectangle( $im, $x0 + 2, $y0 + 2, $x1 - 2, $y0 + (int) max( 4, 10 * $k ), imagecolorallocatealpha( $im, 255, 255, 255, 80 ) );
		}
		$tasche = $hex( '#3d2a19' );
		foreach ( $s['elemente'] as $e ) {
			$ex0 = (int) round( $rand + ( $e['x'] - $e['breite'] / 2 ) * $k );
			$ex1 = (int) round( $rand + ( $e['x'] + $e['breite'] / 2 ) * $k );
			$ey0 = (int) round( $rand + ( $b['hoehe_y'] - $e['y'] - $e['hoehe'] / 2 ) * $k );
			$ey1 = (int) round( $rand + ( $b['hoehe_y'] - $e['y'] + $e['hoehe'] / 2 ) * $k );
			$r   = (int) round( min( $e['eckradius'], $e['breite'] / 2, $e['hoehe'] / 2 ) * $k );
			self::rundrechteck( $im, $ex0, $ey0, $ex1, $ey1, $r, $tasche );
		}
		ob_start();
		imagepng( $im, null, 6 );
		imagedestroy( $im );
		return ob_get_clean();
	}

	private static function rundrechteck( $im, $x0, $y0, $x1, $y1, $r, $farbe ) {
		$r = (int) max( 0, min( $r, ( $x1 - $x0 ) / 2, ( $y1 - $y0 ) / 2 ) );
		if ( $r < 1 ) {
			imagefilledrectangle( $im, $x0, $y0, $x1, $y1, $farbe );
			return;
		}
		imagefilledrectangle( $im, $x0 + $r, $y0, $x1 - $r, $y1, $farbe );
		imagefilledrectangle( $im, $x0, $y0 + $r, $x0 + $r - 1, $y1 - $r, $farbe );
		imagefilledrectangle( $im, $x1 - $r + 1, $y0 + $r, $x1, $y1 - $r, $farbe );
		foreach ( array( array( $x0 + $r, $y0 + $r, 180 ), array( $x1 - $r, $y0 + $r, 270 ), array( $x1 - $r, $y1 - $r, 0 ), array( $x0 + $r, $y1 - $r, 90 ) ) as $c ) {
			imagefilledarc( $im, $c[0], $c[1], 2 * $r, 2 * $r, $c[2], $c[2] + 90, $farbe, IMG_ARC_PIE );
		}
	}

	/* ------------------------------------------------------------ Lieferdatum */

	/** Datum nach n Werktagen (Mo–Fr, ohne bundesweite Feiertage), wie plusWerktage() im Konfigurator. */
	public static function plus_werktage( DateTimeImmutable $start, $n ) {
		$frei = static function ( DateTimeImmutable $d ) {
			if ( (int) $d->format( 'N' ) >= 6 ) {
				return true;
			}
			$j      = (int) $d->format( 'Y' );
			$ostern = self::ostern( $j, $d->getTimezone() );
			$tage   = array( "$j-01-01", "$j-05-01", "$j-10-03", "$j-12-25", "$j-12-26" );
			foreach ( array( -2, 1, 39, 50 ) as $o ) {
				$tage[] = $ostern->modify( ( $o >= 0 ? '+' : '' ) . $o . ' days' )->format( 'Y-m-d' );
			}
			return in_array( $d->format( 'Y-m-d' ), $tage, true );
		};
		$d = $start;
		if ( (int) $d->format( 'G' ) >= 14 || $frei( $d ) ) {
			do {
				$d = $d->modify( '+1 day' );
			} while ( $frei( $d ) );
		}
		while ( $n > 0 ) {
			$d = $d->modify( '+1 day' );
			if ( ! $frei( $d ) ) {
				--$n;
			}
		}
		return $d;
	}

	/** Ostersonntag (Gauß/Anonymer gregorianischer Algorithmus, ohne calendar-Erweiterung). */
	public static function ostern( $j, $tz ) {
		$a = $j % 19;
		$b = intdiv( $j, 100 );
		$c = $j % 100;
		$h = ( 19 * $a + $b - intdiv( $b, 4 ) - intdiv( $b - intdiv( $b + 8, 25 ) + 1, 3 ) + 15 ) % 30;
		$l = ( 32 + 2 * ( $b % 4 ) + 2 * intdiv( $c, 4 ) - $h - ( $c % 4 ) ) % 7;
		$m = intdiv( $a + 11 * $h + 22 * $l, 451 );
		$monat = intdiv( $h + $l - 7 * $m + 114, 31 );
		$tag   = ( ( $h + $l - 7 * $m + 114 ) % 31 ) + 1;
		return new DateTimeImmutable( sprintf( '%04d-%02d-%02d', $j, $monat, $tag ), $tz );
	}

	/** "Mo, 21.12." für Werktage ab heute. */
	public static function datum_in_werktagen( $n ) {
		$tz   = wp_timezone();
		$d    = self::plus_werktage( new DateTimeImmutable( 'now', $tz ), (int) $n );
		$tage = array( 'So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa' );
		return $tage[ (int) $d->format( 'w' ) ] . ', ' . $d->format( 'j.n.' );
	}

	/* ------------------------------------------------------------ Bewertung */

	public static function kassenfeld_text() {
		return 'Ja, nach der Lieferung dürft ihr mich einmal per E-Mail um eine Bewertung bitten (freiwillig, jederzeit widerrufbar).';
	}

	public static function kassenfeld_registrieren() {
		if ( ! function_exists( 'woocommerce_register_additional_checkout_field' ) || (int) HBS::einst()['bewertung_tage'] < 1 ) {
			return;
		}
		woocommerce_register_additional_checkout_field(
			array(
				'id'       => self::FELD_BEWERTUNG,
				'label'    => self::kassenfeld_text(),
				'location' => 'order',
				'type'     => 'checkbox',
				'required' => false,
			)
		);
	}

	public static function kassenfeld_klassisch() {
		if ( (int) HBS::einst()['bewertung_tage'] < 1 ) {
			return;
		}
		printf( '<p class="form-row hbs-bewertung-ok"><label class="woocommerce-form__label woocommerce-form__label-for-checkbox checkbox"><input type="checkbox" class="woocommerce-form__input woocommerce-form__input-checkbox input-checkbox" name="hbs_bewertung_ok" value="1"> <span>%s</span></label></p>', esc_html( self::kassenfeld_text() ) );
	}

	public static function kassenfeld_speichern( $bestellung, $daten ) {
		// phpcs:ignore WordPress.Security.NonceVerification
		if ( ! empty( $_POST['hbs_bewertung_ok'] ) ) {
			$bestellung->update_meta_data( self::META_BEWERTUNG, 'yes' );
		}
	}

	/** Hat der Kunde der Bewertungsbitte zugestimmt? (klassische Kasse oder Block-Kasse) */
	public static function bewertung_erlaubt( $bestellung ) {
		if ( 'yes' === $bestellung->get_meta( self::META_BEWERTUNG ) ) {
			return true;
		}
		$wert = $bestellung->get_meta( '_wc_other/' . self::FELD_BEWERTUNG );
		return in_array( $wert, array( true, 1, '1', 'yes', 'true' ), true );
	}

	public static function bewertung_planen( $bestellung_id ) {
		$bestellung = wc_get_order( $bestellung_id );
		$tage       = (int) HBS::einst()['bewertung_tage'];
		if ( ! $bestellung || $tage < 1 || ! self::bewertung_erlaubt( $bestellung ) || $bestellung->get_meta( '_hbs_bewertung_geplant' ) ) {
			return;
		}
		$wann = time() + $tage * DAY_IN_SECONDS;
		if ( function_exists( 'as_schedule_single_action' ) ) {
			as_schedule_single_action( $wann, self::AKTION, array( (int) $bestellung_id ), 'hangboard-shop' );
		} else {
			wp_schedule_single_event( $wann, self::AKTION, array( (int) $bestellung_id ) );
		}
		$bestellung->update_meta_data( '_hbs_bewertung_geplant', gmdate( 'c', $wann ) );
		$bestellung->save();
	}

	public static function bewertung_senden( $bestellung_id ) {
		$bestellung = wc_get_order( $bestellung_id );
		if ( ! $bestellung || ! $bestellung->has_status( 'completed' ) || ! self::bewertung_erlaubt( $bestellung ) || $bestellung->get_meta( '_hbs_bewertung_gesendet' ) ) {
			return;
		}
		$mails = WC()->mailer()->get_emails();
		if ( isset( $mails['HBS_Mail_Bewertung'] ) ) {
			$mails['HBS_Mail_Bewertung']->trigger( $bestellung_id, $bestellung );
		}
	}

	/* ------------------------------------------------------------ Warenkorb & Kasse */

	/** Board-Positionen im Warenkorb: [key => zustand]. */
	private static function boards_im_korb() {
		$out = array();
		if ( ! function_exists( 'WC' ) || ! WC()->cart ) {
			return $out;
		}
		foreach ( WC()->cart->get_cart() as $key => $item ) {
			if ( isset( $item[ HBS_Shop::KEY ]['zustand'] ) ) {
				$out[ $key ] = array( $item[ HBS_Shop::KEY ]['zustand'], (int) $item['quantity'] );
			}
		}
		return $out;
	}

	/** Box mit Skizze, Maßen, Gewicht und Bearbeiten-Link je Board plus Lieferzeit und Versand. */
	public static function korb_box( $mit_bearbeiten = true ) {
		$boards = self::boards_im_korb();
		if ( ! $boards ) {
			return '';
		}
		$e   = HBS::einst();
		$cfg = HBS_Konfiguration::werkzeug_cfg( $e );
		$o   = '<section class="hbs-korb" aria-label="Deine Hangboards">';
		$nr  = 0;
		foreach ( $boards as $key => $x ) {
			list( $s, $menge ) = $x;
			$z    = HBS_Konfiguration::zusammenfassung( $s, $cfg );
			$link = $mit_bearbeiten ? HBS::link_zu( $s ) : '';
			if ( $link ) {
				$link = str_replace( '#k=', ( false === strpos( $link, '?' ) ? '?' : '&' ) . 'ersetze=' . rawurlencode( $key ) . '#k=', $link );
			}
			$o .= sprintf(
				'<div class="hbs-korb__board"><div class="hbs-korb__skizze">%s</div><div class="hbs-korb__text"><strong>Board %d%s</strong><span>%s · %s · %s</span><span>%s</span>%s</div></div>',
				HBS_Shop::skizze( $s, 200 ), // phpcs:ignore WordPress.Security.EscapeOutput
				++$nr,
				$menge > 1 ? ' (' . $menge . '×)' : '',
				esc_html( $z['Maße'] ),
				esc_html( $z['Holz'] ),
				esc_html( HBS_Konfiguration::gewicht_text( HBS_Konfiguration::gewicht( $s, $e, $cfg ) ) ),
				esc_html( $z['Griffe'] . ', Oberkante ' . $z['Oberkante'] ),
				$link ? '<a class="hbs-korb__bearbeiten" href="' . esc_url( $link ) . '">Im Konfigurator ändern</a>' : ''
			);
		}
		$liefer = array();
		if ( $e['lieferzeit'] ) {
			$liefer[] = esc_html( $e['lieferzeit'] );
		}
		if ( (int) $e['fertigung_max'] > 0 ) {
			$liefer[] = esc_html( 'Bei Bestellung und Zahlung heute voraussichtlich versandbereit bis ' . self::datum_in_werktagen( $e['fertigung_max'] ) );
		}
		$versand = HBS_Shortcodes::versand_info( $e );
		if ( $versand ) {
			$liefer[] = esc_html( $versand );
		}
		if ( $liefer ) {
			$o .= '<ul class="hbs-korb__liefer"><li>' . implode( '</li><li>', $liefer ) . '</li></ul>';
		}
		return $o . '</section>';
	}

	public static function nach_warenkorb_block( $html, $block ) {
		return $html . self::korb_box( true );
	}

	public static function nach_kasse_block( $html, $block ) {
		return $html . self::korb_box( false );
	}

	public static function warenkorb_box_echo() {
		echo self::korb_box( true ); // phpcs:ignore WordPress.Security.EscapeOutput
	}

	public static function kasse_box_echo() {
		echo self::korb_box( false ); // phpcs:ignore WordPress.Security.EscapeOutput
	}

	/** Im Block-Warenkorb statt des Produktbilds die Skizze des eigenen Boards zeigen (PNG-Datei, keine data:-URL). */
	public static function block_bild( $bilder, $item, $key = '' ) {
		if ( ! isset( $item[ HBS_Shop::KEY ]['zustand'] ) ) {
			return $bilder;
		}
		$src = self::vorschau_png( $item[ HBS_Shop::KEY ]['zustand'] );
		if ( ! $src ) {
			return $bilder;
		}
		return array(
			(object) array(
				'id'        => 0,
				'src'       => $src,
				'thumbnail' => $src,
				'srcset'    => '',
				'sizes'     => '',
				'name'      => 'Skizze deines Hangboards',
				'alt'       => 'Skizze deines Hangboards',
			),
		);
	}
}
