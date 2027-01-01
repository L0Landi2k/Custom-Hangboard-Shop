<?php
/**
 * Einstellungsseite: WooCommerce → Hangboard.
 *
 * @package HangboardShop
 */

defined( 'ABSPATH' ) || exit;

class HBS_Einstellungen {

	public static function init() {
		add_action( 'admin_menu', array( __CLASS__, 'menue' ), 60 );
		add_action( 'admin_post_hbs_einstellungen', array( __CLASS__, 'speichern' ) );
		add_filter( 'plugin_action_links_' . plugin_basename( HBS_DATEI ), array( __CLASS__, 'plugin_link' ) );
	}

	public static function plugin_link( $links ) {
		array_unshift( $links, '<a href="' . esc_url( admin_url( 'admin.php?page=hbs-einstellungen' ) ) . '">Einstellungen</a>' );
		return $links;
	}

	public static function menue() {
		$parent = class_exists( 'WooCommerce' ) ? 'woocommerce' : 'options-general.php';
		add_submenu_page( $parent, 'Hangboard', 'Hangboard', 'manage_woocommerce', 'hbs-einstellungen', array( __CLASS__, 'seite' ) );
	}

	private static function tabs() {
		return array(
			'preise'    => 'Preise & Holz',
			'fertigung' => 'Fertigung & Werkzeuge',
			'marketing' => 'Marketing & Tracking',
			'firma'     => 'Firma & Kontakt',
		);
	}

	public static function seite() {
		if ( ! current_user_can( 'manage_woocommerce' ) ) {
			return;
		}
		$e   = HBS::einst();
		$tab = isset( $_GET['tab'] ) && isset( self::tabs()[ $_GET['tab'] ] ) ? sanitize_key( $_GET['tab'] ) : 'preise'; // phpcs:ignore WordPress.Security.NonceVerification
		echo '<div class="wrap"><h1>Hangboard-Shop</h1>';
		if ( isset( $_GET['gespeichert'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			echo '<div class="notice notice-success is-dismissible"><p>Gespeichert.</p></div>';
		}
		if ( isset( $_GET['fehler'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			echo '<div class="notice notice-error"><p>' . esc_html( wp_unslash( $_GET['fehler'] ) ) . '</p></div>'; // phpcs:ignore
		}
		echo '<nav class="nav-tab-wrapper">';
		foreach ( self::tabs() as $k => $t ) {
			printf( '<a class="nav-tab %s" href="%s">%s</a>', $k === $tab ? 'nav-tab-active' : '', esc_url( admin_url( 'admin.php?page=hbs-einstellungen&tab=' . $k ) ), esc_html( $t ) );
		}
		echo '</nav><form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '">';
		wp_nonce_field( 'hbs_einstellungen' );
		echo '<input type="hidden" name="action" value="hbs_einstellungen"><input type="hidden" name="tab" value="' . esc_attr( $tab ) . '">';
		echo '<table class="form-table" role="presentation">';
		call_user_func( array( __CLASS__, 'tab_' . $tab ), $e );
		echo '</table>';
		submit_button( 'Speichern' );
		echo '</form></div>';
	}

	private static function zeile( $label, $html, $hilfe = '' ) {
		echo '<tr><th scope="row">' . esc_html( $label ) . '</th><td>' . $html; // phpcs:ignore WordPress.Security.EscapeOutput
		if ( $hilfe ) {
			echo '<p class="description">' . wp_kses_post( $hilfe ) . '</p>';
		}
		echo '</td></tr>';
	}

	private static function zahl( $name, $wert, $schritt = '0.01', $einheit = '€' ) {
		return sprintf( '<input type="number" step="%s" min="0" name="%s" value="%s" class="small-text"> %s', esc_attr( $schritt ), esc_attr( $name ), esc_attr( $wert ), esc_html( $einheit ) );
	}

	private static function text( $name, $wert, $klasse = 'regular-text', $platzhalter = '' ) {
		return sprintf( '<input type="text" name="%s" value="%s" class="%s" placeholder="%s">', esc_attr( $name ), esc_attr( $wert ), esc_attr( $klasse ), esc_attr( $platzhalter ) );
	}

	private static function tab_preise( $e ) {
		$p = $e['preise'];
		echo '<tr><td colspan="2"><div class="notice notice-warning inline"><p><strong>Platzhalter-Preise.</strong> Alle Sätze sind Annahmen, bis die Vollkostenkalkulation steht. Preise sind Bruttopreise inkl. MwSt. Der Server rechnet jeden Warenkorb mit diesen Werten neu; der Preis im Browser ist nur die Anzeige.</p></div></td></tr>';
		echo '<tr><td colspan="2"><p><strong>So rechnet der Shop:</strong> Holz + (Grundpreis + Oberfläche + Griffe + Aufschläge) × Längenfaktor, aufgerundet auf ,90 €. Der Kunde sieht jede Zeile einzeln im Konfigurator.</p></td></tr>';
		echo '<tr><th colspan="2"><h3 style="margin:0">Holz</h3></th></tr>';
		$zeilen = array();
		foreach ( HBS_Konfiguration::materialien( $e ) as $m ) {
			$zeilen[] = implode( ' | ', array( $m['name'], $m['m3'], $m['farbe'], $m['text'], $m['dichte'] ) );
		}
		self::zeile(
			'Holzarten',
			'<textarea name="materialien" rows="6" class="large-text code">' . esc_textarea( implode( "\n", $zeilen ) ) . '</textarea>',
			'Eine Holzart pro Zeile: <code>Name | Preis je m³ in € | Farbe (#hex, für die 3D-Ansicht) | kurze Beschreibung | Dichte in kg/m³</code>. Die Dichte braucht der Konfigurator für das angezeigte Gewicht (Richtwerte: Buche 720, Esche 690, Ahorn 630). Neue Holzart = neue Zeile, sie erscheint sofort im Konfigurator.'
		);
		self::zeile( 'Verschnittfaktor', self::zahl( 'preise[verschnitt]', $p['verschnitt'], '0.05', '×' ), 'Fertiges Brettvolumen × Faktor = eingekauftes Holz. 1,4 heißt 40 % Verschnitt. Beispiel: 600 × 180 × 35 mm Buche = 3,78 dm³ × 1,4 × 1.600 €/m³ = 8,47 €.' );
		echo '<tr><th colspan="2"><h3 style="margin:0">Fertigung</h3></th></tr>';
		self::zeile( 'Grundpreis je Brett', self::zahl( 'preise[grund]', $p['grund'] ), 'Rüsten, Zuschnitt, Verpackung, Abwicklung.' );
		self::zeile( 'Oberfläche je m²', self::zahl( 'preise[oberflaeche]', $p['oberflaeche'], '0.5', '€/m²' ), 'Schleifen und Ölen, gerechnet auf alle sechs Seiten. 600 × 180 × 35 mm sind 0,27 m².' );
		self::zeile( 'Je gefrästem Griff', self::zahl( 'preise[je_griff]', $p['je_griff'] ), 'Fixwert pro Leiste/Tasche. Mehr Griffe = höherer Preis.' );
		self::zeile( 'Aufschlag tiefer Griff', self::zahl( 'preise[je_griff_tief]', $p['je_griff_tief'] ) . ' ab ' . self::zahl( 'preise[tief_ab]', $p['tief_ab'], '0.5', 'mm Tiefe' ) );
		self::zeile( 'Aufschlag je Sloper', self::zahl( 'preise[je_sloper]', $p['je_sloper'] ), 'Zweiter Arbeitsgang mit dem V-Fräser.' );
		self::zeile( 'Oberkante gerundet (R10/R15/R20)', self::zahl( 'preise[griffkante]', $p['griffkante'] ) );
		self::zeile( 'Oberkante Fase (Sloper-Schräge oben)', self::zahl( 'preise[kante_fase]', $p['kante_fase'] ) );
		echo '<tr><th colspan="2"><h3 style="margin:0">Länge</h3></th></tr>';
		self::zeile( 'Basislänge', self::zahl( 'preise[laenge_basis]', $p['laenge_basis'], '10', 'mm' ), 'Bei dieser Länge ist der Faktor 1,0.' );
		self::zeile( 'Längenfaktor', self::zahl( 'preise[laenge_prozent]', $p['laenge_prozent'], '0.5', '% je 100 mm' ), 'Wirkt auf die Fertigung (nicht aufs Holz, das wächst schon mit der Länge). Bei 5 % und Basis 600 mm: 1.500 mm = Faktor 1,45, 400 mm = Faktor 0,9.' );
		self::zeile( 'Kleinster Faktor', self::zahl( 'preise[faktor_min]', $p['faktor_min'], '0.05', '×' ), 'Kurze Bretter werden höchstens so weit günstiger.' );
		echo '<tr><th colspan="2"><h3 style="margin:0">Konfigurator</h3></th></tr>';
		self::zeile( 'Lieferzeit-Hinweis', self::text( 'lieferzeit', $e['lieferzeit'] ), 'Steht im Konfigurator unter dem Preis, im Warenkorb und in der Kasse.' );
		self::zeile( 'Fertigungszeit', self::zahl( 'fertigung_min', $e['fertigung_min'], '1', '' ) . ' bis ' . self::zahl( 'fertigung_max', $e['fertigung_max'], '1', 'Werktage' ), 'Daraus rechnet der Konfigurator das voraussichtliche Versanddatum (Mo–Fr, Bestellungen nach 14 Uhr zählen ab dem nächsten Werktag). Bundesweite Feiertage werden übersprungen.' );
		self::zeile( 'Versandkosten-Hinweis', self::text( 'versand_text', $e['versand_text'], 'large-text', 'leer = automatisch aus den WooCommerce-Versandzonen' ), 'Steht im Konfigurator direkt unter dem Preis. Leer lassen, dann liest der Shop die Kosten aus WooCommerce → Einstellungen → Versand.' );
		echo '<tr><th colspan="2"><h3 style="margin:0">Mails nach dem Kauf</h3></th></tr>';
		self::zeile( 'Bitte um Bewertung nach', self::zahl( 'bewertung_tage', $e['bewertung_tage'], '1', 'Tagen nach „Fertiggestellt“' ), 'Geht nur an Kunden, die an der Kasse ausdrücklich zugestimmt haben (Häkchen). 0 = nie senden.' );
		self::zeile( 'Link für Bewertungen', self::text( 'bewertung_url', $e['bewertung_url'], 'large-text', 'https://g.page/r/…/review' ), 'Zum Beispiel dein Google-Bewertungslink. Leer = Kunden antworten einfach auf die Mail (gern mit Foto).' );
		self::zeile( 'Max. Griffe je Brett', self::zahl( 'max_griffe', $e['max_griffe'], '1', '' ) );
		self::zeile( 'Max. Bretthöhe im Konfigurator', self::zahl( 'ui_max_hoehe', $e['ui_max_hoehe'], '1', 'mm' ), 'Die Maschine kann bis zur Spannhöhe (900 mm); für Hangboards reichen 400 mm.' );
	}

	private static function tab_fertigung( $e ) {
		$cfg      = HBS_Konfiguration::werkzeug_cfg( $e );
		$eigen    = ! empty( $e['werkzeuge_json'] );
		$json     = $eigen ? $e['werkzeuge_json'] : wp_json_encode( $cfg, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES );
		$liste    = '<table class="widefat striped" style="max-width:760px"><thead><tr><th>Nr.</th><th>Werkzeug</th><th>D / R</th><th>n</th><th>Vorschub</th></tr></thead><tbody>';
		foreach ( $cfg['werkzeuge'] as $nr => $w ) {
			$liste .= sprintf(
				'<tr><td>%s</td><td>%s</td><td>%s</td><td>%s</td><td>%s</td></tr>',
				esc_html( $nr ),
				esc_html( isset( $w['bezeichnung'] ) ? $w['bezeichnung'] : '' ),
				esc_html( 'radius' === $w['typ'] ? 'R' . $w['radius'] : 'D' . $w['durchmesser'] ),
				esc_html( $w['drehzahl'] ),
				esc_html( $w['vorschub'] )
			);
		}
		$liste .= '</tbody></table>';
		echo '<tr><td colspan="2"><div class="notice notice-warning inline"><p><strong>Nichts ungeprüft an die Maschine.</strong> Jede .hop-Datei zuerst in HOPS simulieren, neue Varianten zuerst in MDF fräsen. Werkzeugnummern sind fiktiv, bis sie mit der echten HOPS-Werkzeugverwaltung abgeglichen sind.</p></div></td></tr>';
		self::zeile( 'Aktive Werkzeuge', $liste, sprintf( 'Maschine: %s, HOPS %s, Befehl <code>%s</code>, WZGV <code>%s</code>.', esc_html( $cfg['maschine']['name'] ?? '' ), esc_html( $cfg['maschine']['hops_version'] ), esc_html( $cfg['maschine']['werkzeugbefehl'] ), esc_html( $cfg['maschine']['wzgv'] ) ) );
		self::zeile(
			'Werkzeuge & Grenzen (JSON)',
			'<textarea name="werkzeuge_json" rows="22" class="large-text code" spellcheck="false">' . esc_textarea( $json ) . '</textarea><label><input type="checkbox" name="werkzeuge_reset" value="1"> Auf Standard (config/werkzeuge.json im Plugin) zurücksetzen</label>',
			( $eigen ? '<strong>Eigene Werte aktiv.</strong> ' : 'Zeigt die Standardwerte aus dem Plugin. ' ) . 'Gleiches Format wie <code>tools/hops-generator/werkzeuge.json</code>. Ungültiges JSON wird nicht gespeichert. Änderungen gelten sofort für Konfigurator, Warenkorbprüfung und .hop-Export.'
		);
	}

	private static function tab_marketing( $e ) {
		echo '<tr><td colspan="2"><p>Tracking-Skripte werden <strong>nur nach Einwilligung</strong> geladen. Dafür muss ein Consent-Plugin mit WP Consent API aktiv sein (z. B. Complianz oder Real Cookie Banner). Ohne Consent-Plugin wird nichts geladen.</p>';
		echo '<p>Status WP Consent API: ' . ( function_exists( 'wp_has_consent' ) ? '<strong style="color:#2b7a4b">aktiv</strong>' : '<strong style="color:#a00">nicht gefunden</strong> (Tracking bleibt aus)' ) . '</p></td></tr>';
		self::zeile( 'Google Analytics 4', self::text( 'ga4_id', $e['ga4_id'], 'regular-text', 'G-XXXXXXXXXX' ), 'Mess-ID. Ereignisse: view_item, add_to_cart, begin_checkout, purchase. Kategorie: Statistik.' );
		self::zeile( 'Meta Pixel', self::text( 'meta_pixel_id', $e['meta_pixel_id'], 'regular-text', '123456789012345' ), 'Pixel-ID für Instagram/Facebook-Werbung. Kategorie: Marketing.' );
		self::zeile( 'Newsletter-Formular', self::text( 'newsletter_code', $e['newsletter_code'], 'large-text', '[mailpoet_form id="1"]' ), 'Shortcode des Newsletter-Plugins (empfohlen: MailPoet, Double-Opt-in). Wird im Newsletter-Block der Startseite und im Footer angezeigt. Leer = Block ist für Besucher ausgeblendet.' );
	}

	private static function tab_firma( $e ) {
		echo '<tr><td colspan="2"><p>Diese Angaben erscheinen im Footer, auf der Kontaktseite und in den strukturierten Daten für Google (Organization). Der Markenname ist der <a href="' . esc_url( admin_url( 'options-general.php' ) ) . '">Website-Titel</a>, das Logo setzt du unter <a href="' . esc_url( admin_url( 'customize.php?autofocus[section]=title_tagline' ) ) . '">Design → Customizer → Website-Informationen</a>.</p></td></tr>';
		self::zeile( 'Firma / Inhaber', self::text( 'firma', $e['firma'], 'regular-text', 'Andreas Muster, Schreinerei' ) );
		self::zeile( 'Straße', self::text( 'strasse', $e['strasse'] ) );
		self::zeile( 'PLZ & Ort', self::text( 'plz_ort', $e['plz_ort'] ) );
		self::zeile( 'Telefon', self::text( 'telefon', $e['telefon'] ) );
		self::zeile( 'E-Mail', self::text( 'email', $e['email'] ) );
		self::zeile( 'Instagram-URL', self::text( 'instagram', $e['instagram'], 'regular-text', 'https://instagram.com/…' ) );
		self::zeile( 'YouTube-URL', self::text( 'youtube', $e['youtube'], 'regular-text', 'https://youtube.com/@…' ) );
	}

	public static function speichern() {
		if ( ! current_user_can( 'manage_woocommerce' ) ) {
			wp_die( 'Keine Berechtigung.' );
		}
		check_admin_referer( 'hbs_einstellungen' );
		$e    = HBS::einst();
		$tab  = isset( $_POST['tab'] ) ? sanitize_key( $_POST['tab'] ) : 'preise';
		$post = wp_unslash( $_POST );
		$ziel = admin_url( 'admin.php?page=hbs-einstellungen&tab=' . $tab );

		if ( 'preise' === $tab ) {
			foreach ( array_keys( $e['preise'] ) as $k ) {
				if ( isset( $post['preise'][ $k ] ) && is_numeric( $post['preise'][ $k ] ) ) {
					$e['preise'][ $k ] = max( 0, (float) $post['preise'][ $k ] );
				}
			}
			$mats = array();
			foreach ( preg_split( '/\r?\n/', (string) ( $post['materialien'] ?? '' ) ) as $z ) {
				$t = array_map( 'trim', explode( '|', $z ) );
				if ( count( $t ) >= 2 && '' !== $t[0] && is_numeric( str_replace( ',', '.', $t[1] ) ) ) {
					$mats[] = array(
						'name'  => sanitize_text_field( $t[0] ),
						'm3'    => (float) str_replace( ',', '.', $t[1] ),
						'farbe' => isset( $t[2] ) && sanitize_hex_color( $t[2] ) ? sanitize_hex_color( $t[2] ) : '#d9b68a',
						'text'  => isset( $t[3] ) ? sanitize_text_field( $t[3] ) : '',
					);
					if ( isset( $t[4] ) && is_numeric( str_replace( ',', '.', $t[4] ) ) && (float) str_replace( ',', '.', $t[4] ) > 0 ) {
						$mats[ count( $mats ) - 1 ]['dichte'] = (float) str_replace( ',', '.', $t[4] );
					}
				}
			}
			if ( $mats ) {
				$e['materialien'] = $mats;
			}
			$e['lieferzeit']   = sanitize_text_field( $post['lieferzeit'] ?? '' );
			$e['fertigung_min'] = max( 0, min( 120, (int) ( $post['fertigung_min'] ?? 7 ) ) );
			$e['fertigung_max'] = max( $e['fertigung_min'], min( 120, (int) ( $post['fertigung_max'] ?? 10 ) ) );
			$e['versand_text']  = sanitize_text_field( $post['versand_text'] ?? '' );
			$e['bewertung_tage'] = max( 0, min( 90, (int) ( $post['bewertung_tage'] ?? 14 ) ) );
			$e['bewertung_url']  = esc_url_raw( $post['bewertung_url'] ?? '' );
			$e['max_griffe']   = max( 1, min( 60, (int) ( $post['max_griffe'] ?? 24 ) ) );
			$e['ui_max_hoehe'] = max( 80, min( 900, (int) ( $post['ui_max_hoehe'] ?? 400 ) ) );
		} elseif ( 'fertigung' === $tab ) {
			if ( ! empty( $post['werkzeuge_reset'] ) ) {
				$e['werkzeuge_json'] = '';
			} else {
				$roh = trim( (string) ( $post['werkzeuge_json'] ?? '' ) );
				$cfg = json_decode( $roh, true );
				if ( ! HBS_Konfiguration::werkzeug_cfg_gueltig( $cfg ) ) {
					wp_safe_redirect( add_query_arg( 'fehler', rawurlencode( 'Nicht gespeichert: Das JSON ist ungültig oder es fehlen Pflichtfelder (maschine, grenzen, werkzeuge, standard).' ), $ziel ) );
					exit;
				}
				$std                 = json_decode( file_get_contents( HBS_PFAD . 'config/werkzeuge.json' ), true );
				$e['werkzeuge_json'] = ( $cfg == $std ) ? '' : wp_json_encode( $cfg, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES ); // phpcs:ignore Universal.Operators.StrictComparisons
			}
		} elseif ( 'marketing' === $tab ) {
			$e['ga4_id']          = preg_replace( '/[^A-Z0-9\-]/', '', strtoupper( (string) ( $post['ga4_id'] ?? '' ) ) );
			$e['meta_pixel_id']   = preg_replace( '/\D/', '', (string) ( $post['meta_pixel_id'] ?? '' ) );
			$e['newsletter_code'] = sanitize_text_field( $post['newsletter_code'] ?? '' );
		} elseif ( 'firma' === $tab ) {
			foreach ( array( 'firma', 'strasse', 'plz_ort', 'telefon' ) as $k ) {
				$e[ $k ] = sanitize_text_field( $post[ $k ] ?? '' );
			}
			$e['email']     = sanitize_email( $post['email'] ?? '' );
			$e['instagram'] = esc_url_raw( $post['instagram'] ?? '' );
			$e['youtube']   = esc_url_raw( $post['youtube'] ?? '' );
		}
		update_option( HBS::OPTION, $e );
		wp_safe_redirect( add_query_arg( 'gespeichert', 1, $ziel ) );
		exit;
	}
}
