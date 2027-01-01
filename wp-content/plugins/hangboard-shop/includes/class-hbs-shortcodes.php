<?php
/**
 * Shortcodes:
 *   [hangboard_konfigurator]  Konfigurator (normalerweise automatisch auf der Produktseite)
 *   [hb_vorlagen]             Karten mit Startbrettern, verlinken in den Konfigurator
 *   [hb_befestigung]          Befestigungs-Sets aus der Kategorie "befestigung"
 *   [hb_newsletter]           Newsletter-Formular (Shortcode aus den Einstellungen)
 *   [hb_kontakt]              Schlichtes Kontaktformular (Nonce + Honeypot, schickt an Admin-E-Mail)
 *   [hb_firma feld="email"]   Einzelne Firmenangabe aus den Einstellungen
 *   [hb_wandcheck]            "Hält das an meiner Wand?" – Wand wählen, passendes Set sehen (ohne JavaScript)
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
		add_shortcode( 'hb_wandcheck', array( __CLASS__, 'wandcheck' ) );
		add_action( 'init', array( __CLASS__, 'kontakt_senden' ) );
		add_action( 'wp_enqueue_scripts', array( __CLASS__, 'assets_registrieren' ) );
	}

	public static function assets_registrieren() {
		$v = HBS_VERSION;
		wp_register_style( 'hbs-fx-glide', HBS_URL . 'assets/css/fx-glide.css', array(), $v );
		wp_register_style( 'hbs-konfigurator', HBS_URL . 'assets/css/konfigurator.css', array( 'hbs-fx-glide' ), $v );
		wp_register_script( 'hbs-core', HBS_URL . 'assets/js/konfigurator-core.js', array(), $v, true );
		wp_register_script( 'hbs-fx-glide', HBS_URL . 'assets/js/fx-glide.js', array(), $v, true );
		wp_register_script( 'hbs-konfigurator', HBS_URL . 'assets/js/konfigurator.js', array( 'hbs-core', 'hbs-fx-glide' ), $v, true );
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
				'versand_info' => self::versand_info( $e ),
				'lieferung'  => array(
					'min' => (int) $e['fertigung_min'],
					'max' => (int) $e['fertigung_max'],
				),
			)
		);
		ob_start();
		include HBS_PFAD . 'templates/konfigurator.php';
		return ob_get_clean();
	}

	/**
	 * Versandkosten als kurzer Satz, z. B. "Versand in Deutschland 6,90 €, ab 150,00 € versandkostenfrei."
	 * Eigener Text aus den Einstellungen hat Vorrang, sonst aus den WooCommerce-Versandzonen gelesen.
	 */
	public static function versand_info( array $e = array() ) {
		$e = $e ? $e : HBS::einst();
		if ( '' !== trim( (string) $e['versand_text'] ) ) {
			return (string) $e['versand_text'];
		}
		if ( ! class_exists( 'WC_Shipping_Zones' ) ) {
			return '';
		}
		$saetze = array();
		foreach ( WC_Shipping_Zones::get_zones() as $z ) {
			$zone   = new WC_Shipping_Zone( $z['id'] );
			$laender = array();
			foreach ( $zone->get_zone_locations() as $ort ) {
				if ( 'country' === $ort->type ) {
					$laender[] = $ort->code;
				}
			}
			if ( ! $laender ) {
				continue;
			}
			$kosten = null;
			$frei   = null;
			foreach ( $zone->get_shipping_methods( true ) as $m ) {
				if ( 'flat_rate' === $m->id && is_numeric( $m->get_option( 'cost' ) ) ) {
					$netto = (float) $m->get_option( 'cost' );
					$steuer = 0;
					if ( wc_tax_enabled() && 'taxable' === $m->get_option( 'tax_status' ) ) {
						$steuer = array_sum( WC_Tax::calc_tax( $netto, WC_Tax::find_shipping_rates( array( 'country' => $laender[0], 'tax_class' => '' ) ), false ) );
					}
					$brutto = $netto + $steuer;
					$kosten = null === $kosten ? $brutto : min( $kosten, $brutto );
				} elseif ( 'free_shipping' === $m->id && in_array( $m->get_option( 'requires' ), array( 'min_amount', 'either' ), true ) && is_numeric( $m->get_option( 'min_amount' ) ) ) {
					$frei = (float) $m->get_option( 'min_amount' );
				} elseif ( 'free_shipping' === $m->id && '' === $m->get_option( 'requires' ) ) {
					$frei = 0.0;
				}
			}
			if ( null === $kosten && null === $frei ) {
				continue;
			}
			$land = WC()->countries->get_countries()[ $laender[0] ] ?? $z['zone_name'];
			$t    = 'Versand nach ' . ( 'DE' === $laender[0] ? 'Deutschland' : $land ) . ' ';
			if ( 0.0 === $frei ) {
				$t .= 'kostenlos';
			} else {
				$t .= null !== $kosten ? wp_strip_all_tags( wc_price( round( $kosten, 2 ) ) ) : '';
				if ( $frei ) {
					$t .= ', ab ' . wp_strip_all_tags( wc_price( $frei ) ) . ' versandkostenfrei';
				}
			}
			$saetze[ $laender[0] ] = $t;
		}
		if ( ! $saetze ) {
			return '';
		}
		uksort( $saetze, static function ( $a, $b ) { return ( 'DE' === $b ) - ( 'DE' === $a ); } );
		return implode( ' · ', $saetze ) . '.';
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
		$leer = null;
		foreach ( HBS::vorlagen() as $v ) {
			if ( empty( $v['zustand']['elemente'] ) ) {
				$leer = $v; // Leeres Brett nicht als Karte, sondern als Link darunter.
				continue;
			}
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
				( ! empty( $v['niveau'] ) ? '<span class="hb-niveau">' . esc_html( $v['niveau'] ) . '</span> ' : '' ) . esc_html( $v['untertitel'] ),
				esc_html( $v['text'] ),
				esc_html( sprintf( '%d × %d × %d mm · %s · %d Griffe', $b['laenge_x'], $b['hoehe_y'], $b['dicke_z'], $b['material'], count( $v['zustand']['elemente'] ) ) )
			);
		}
		$o .= '</div>';
		if ( $leer ) {
			$o .= sprintf( '<p class="hb-vorlagen__leer">Lieber bei null anfangen? <a href="%s">Mit leerem Brett starten <span aria-hidden="true">→</span></a></p>', esc_url( add_query_arg( 'vorlage', $leer['key'], $url ) ) );
		}
		return $o;
	}

	/** Link + Name eines Befestigungs-Sets per Produkt-Slug ('' wenn es das Produkt nicht gibt). */
	private static function set_link( $slug ) {
		$p = get_page_by_path( $slug, OBJECT, 'product' );
		if ( ! $p || 'publish' !== $p->post_status ) {
			return '';
		}
		return sprintf( '<a class="hb-wandcheck__set" href="%s">%s <span aria-hidden="true">→</span></a>', esc_url( get_permalink( $p ) ), esc_html( get_the_title( $p ) ) );
	}

	/**
	 * Wand-Check: Radiobuttons, die Antwort blendet CSS (:has) ein. Funktioniert ohne JavaScript.
	 * Texte bewusst vorsichtig: ersetzt keine Fachberatung, keine Traglastzusagen.
	 */
	public static function wandcheck() {
		$w = array(
			'beton'    => array(
				'Beton oder Vollziegel',
				'Bohrmehl grau oder durchgehend rot, der Bohrer läuft gleichmäßig schwer.',
				'gut',
				'Die beste Grundlage. Mit dem Wandmontage-Set und zugelassenen Markendübeln hängt dein Brett sicher. Achte auf die Randabstände der Dübel und bohre nicht in Fugen.',
				array( 'wandmontage-set-beton' ),
			),
			'loch'     => array(
				'Lochziegel oder Kalksandstein',
				'Der Bohrer fällt immer wieder in Hohlräume.',
				'mittel',
				'Geht, aber nur mit Dübeln für Lochsteine und ohne Schlag gebohrt. Am sichersten ist die Montageplatte, sie verteilt die Last auf mehr Befestigungspunkte. Schreib uns vorher kurz, dann sagen wir dir, welche Dübel passen.',
				array( 'montageplatte-multiplex' ),
			),
			'holz'     => array(
				'Holzbalken, Sparren oder Holzständerwand',
				'Dachschräge, Keller, Gartenhaus.',
				'gut',
				'Ideal, wenn du direkt in tragende Balken schraubst und nicht nur in die Verkleidung. Liegen die Balken weiter auseinander als dein Brett lang ist, kommt die Montageplatte dazwischen.',
				array( 'montage-set-holzbalken', 'montageplatte-multiplex' ),
			),
			'trocken'  => array(
				'Gipskarton oder Trockenbau',
				'Klingt hohl, Bohrmehl weiß.',
				'schlecht',
				'Bitte nicht direkt an Gipskarton schrauben, die Platte reißt aus. Entweder du findest die Holz- oder Metallständer dahinter und setzt eine Montageplatte darauf, oder du hängst dein Brett portabel auf. Im Zweifel frag einen Fachbetrieb.',
				array( 'portables-set', 'montageplatte-multiplex' ),
			),
			'poren'    => array(
				'Porenbeton (Gasbeton, Ytong)',
				'Sehr leicht zu bohren, weißgraues, feines Bohrmehl.',
				'schlecht',
				'Ohne Fachberatung ungeeignet: Normale Dübel halten die ruckartige Last hier nicht zuverlässig. Lass dich von einem Fachbetrieb beraten oder nutze das portable Set.',
				array( 'portables-set' ),
			),
			'mobil'    => array(
				'Mietwohnung, Türrahmen oder unterwegs',
				'Du willst oder darfst nicht bohren.',
				'gut',
				'Kein Bohren nötig: Mit dem portablen Set hängst du das Brett mit Bandschlingen an eine Klimmzugstange, einen Deckenbalken oder einen Baum.',
				array( 'portables-set' ),
			),
		);
		$stufen = array(
			'gut'      => 'Passt',
			'mittel'   => 'Geht mit Vorsicht',
			'schlecht' => 'Nicht direkt',
		);
		$o = '<div class="hb-wandcheck"><fieldset><legend>Woraus besteht deine Wand?</legend><div class="hb-wandcheck__optionen">';
		foreach ( $w as $k => $x ) {
			$o .= sprintf( '<label class="hb-wandcheck__option"><input type="radio" name="hb-wand" value="%1$s"><span><strong>%2$s</strong><small>%3$s</small></span></label>', esc_attr( $k ), esc_html( $x[0] ), esc_html( $x[1] ) );
		}
		$o .= '</div></fieldset><div class="hb-wandcheck__antworten" aria-live="polite">';
		$o .= '<p class="hb-wandcheck__start">Wähle oben deine Wand. Weißt du es nicht? Eine kleine Probebohrung an unauffälliger Stelle verrät es am Bohrmehl.</p>';
		foreach ( $w as $k => $x ) {
			$sets = array_filter( array_map( array( __CLASS__, 'set_link' ), $x[4] ) );
			$o   .= sprintf(
				'<div class="hb-wandcheck__antwort hb-wandcheck__antwort--%1$s" data-wand="%2$s"><p class="hb-wandcheck__stufe">%3$s</p><p>%4$s</p>%5$s</div>',
				esc_attr( $x[2] ),
				esc_attr( $k ),
				esc_html( $stufen[ $x[2] ] ),
				esc_html( $x[3] ),
				$sets ? '<p class="hb-wandcheck__sets">Passend: ' . implode( ' ', $sets ) . '</p>' : ''
			);
		}
		$o .= '</div><p class="hb-wandcheck__hinweis">Der Wand-Check ersetzt keine Fachberatung vor Ort. Prüfe vor dem Bohren auf Leitungen und halte dich an die Angaben des Dübelherstellers.</p></div>';
		return $o;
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
