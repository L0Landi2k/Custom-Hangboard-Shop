<?php
/**
 * Konfiguration: Kundenzustand pruefen, in Generator-Bestellung umwandeln, Preis rechnen.
 *
 * Reine Logik ohne WordPress-Aufrufe (ausser in den mit "wp" markierten Helfern),
 * damit sie im Paritaetstest per PHP-CLI laufen kann.
 *
 * @package HangboardShop
 */

defined( 'ABSPATH' ) || defined( 'HBS_CLI' ) || exit;

class HBS_Konfiguration {

	const EPS = 1e-9;

	/** Standardwerte aller Einstellungen. Preise sind PLATZHALTER bis zur Vollkostenkalkulation. */
	public static function standard_einstellungen() {
		return array(
			'preise'          => array(
				'grund'          => 49,
				'verschnitt'     => 1.4,
				'oberflaeche'    => 30,
				'je_griff'       => 6,
				'je_griff_tief'  => 2,
				'tief_ab'        => 20,
				'griffkante'     => 9,
				'kante_fase'     => 12,
				'je_sloper'      => 6,
				'laenge_basis'   => 600,
				'laenge_prozent' => 5,
				'faktor_min'     => 0.8,
			),
			'materialien'     => array(
				array( 'name' => 'Buche', 'm3' => 1600, 'farbe' => '#d9b68a', 'text' => 'Hart, fein, klassisch hell. Unser Standard.', 'dichte' => 720 ),
				array( 'name' => 'Esche', 'm3' => 1800, 'farbe' => '#e2cba3', 'text' => 'Zäh und elastisch, lebhafte Maserung.', 'dichte' => 690 ),
				array( 'name' => 'Ahorn', 'm3' => 2200, 'farbe' => '#efdcbc', 'text' => 'Sehr hell, sehr glatte Oberfläche.', 'dichte' => 630 ),
			),
			'max_griffe'      => 24,
			'ui_max_hoehe'    => 400,
			'lieferzeit'      => 'Gefertigt in 7–10 Werktagen',
			'fertigung_min'   => 7,
			'fertigung_max'   => 10,
			'versand_text'    => '',
			'bewertung_tage'  => 14,
			'bewertung_url'   => '',
			'werkzeuge_json'  => '',
			'ga4_id'          => '',
			'meta_pixel_id'   => '',
			'newsletter_code' => '',
			'firma'           => '',
			'strasse'         => '',
			'plz_ort'         => '',
			'telefon'         => '',
			'email'           => '',
			'instagram'       => '',
			'youtube'         => '',
			'produkt_id'      => 0,
		);
	}

	/** Werkzeug-/Maschinenkonfiguration (werkzeuge.json oder Ueberschreibung aus den Einstellungen). */
	public static function werkzeug_cfg( array $einst = array() ) {
		if ( ! empty( $einst['werkzeuge_json'] ) ) {
			$cfg = json_decode( $einst['werkzeuge_json'], true );
			if ( is_array( $cfg ) && self::werkzeug_cfg_gueltig( $cfg ) ) {
				return $cfg;
			}
		}
		return json_decode( file_get_contents( dirname( __DIR__ ) . '/config/werkzeuge.json' ), true );
	}

	/** Minimalpruefung, damit eine kaputte Einstellung den Shop nicht lahmlegt. */
	public static function werkzeug_cfg_gueltig( $cfg ) {
		if ( ! is_array( $cfg ) ) {
			return false;
		}
		foreach ( array( 'maschine', 'grenzen', 'werkzeuge', 'standard' ) as $k ) {
			if ( empty( $cfg[ $k ] ) || ! is_array( $cfg[ $k ] ) ) {
				return false;
			}
		}
		foreach ( array( 'max_spannhoehe_y', 'spannzone_unten_y', 'sicherheitshoehe_z', 'hops_version', 'wzgv', 'werkzeugbefehl' ) as $k ) {
			if ( ! isset( $cfg['maschine'][ $k ] ) ) {
				return false;
			}
		}
		foreach ( array( 'brett_x_min', 'brett_x_max', 'brett_y_min', 'brett_z_min', 'brett_z_max', 'min_restboden', 'min_randabstand', 'min_steg' ) as $k ) {
			if ( ! isset( $cfg['grenzen'][ $k ] ) || ! is_numeric( $cfg['grenzen'][ $k ] ) ) {
				return false;
			}
		}
		foreach ( $cfg['werkzeuge'] as $wz ) {
			if ( ! isset( $wz['typ'], $wz['vorschub'], $wz['eintauch'], $wz['austauch'], $wz['drehzahl'], $wz['durchmesser'] ) ) {
				return false;
			}
			if ( 'schaft' === $wz['typ'] && ! isset( $wz['schneidenlaenge'], $wz['max_zustellung'], $wz['ueberlappung'], $wz['rampenwinkel'] ) ) {
				return false;
			}
			if ( 'radius' === $wz['typ'] && ! isset( $wz['radius'], $wz['spitzen_durchmesser'], $wz['vorschnitt'] ) ) {
				return false;
			}
		}
		$t = self::taschen_werkzeuge( $cfg );
		return ! empty( $t ) && isset( $cfg['standard']['griffkante'], $cfg['werkzeuge'][ $cfg['standard']['griffkante'] ] );
	}

	/** Reihenfolge der automatischen Werkzeugwahl: Standard-Taschenfraeser zuerst, dann kleinere Durchmesser. */
	public static function taschen_werkzeuge( array $cfg ) {
		$liste = array();
		foreach ( $cfg['werkzeuge'] as $nr => $wz ) {
			if ( 'schaft' === $wz['typ'] ) {
				$liste[ (string) $nr ] = $wz['durchmesser'];
			}
		}
		$std = isset( $cfg['standard']['tasche'] ) ? (string) $cfg['standard']['tasche'] : '';
		if ( ! isset( $liste[ $std ] ) ) {
			return array_keys( $liste );
		}
		$rest = array_filter(
			$liste,
			function ( $d ) use ( $liste, $std ) {
				return $d < $liste[ $std ];
			}
		);
		arsort( $rest );
		return array_merge( array( $std ), array_map( 'strval', array_keys( $rest ) ) );
	}

	/** Daten fuer das JavaScript (CFG in konfigurator-core.js). */
	public static function js_cfg( array $einst ) {
		$cfg = self::werkzeug_cfg( $einst );
		$wz  = array();
		foreach ( $cfg['werkzeuge'] as $nr => $w ) {
			$wz[ (string) $nr ] = array(
				'typ'             => $w['typ'],
				'durchmesser'     => $w['durchmesser'],
				'schneidenlaenge' => isset( $w['schneidenlaenge'] ) ? $w['schneidenlaenge'] : 0,
				'radius'          => isset( $w['radius'] ) ? $w['radius'] : 0,
				'spitzen_durchmesser' => isset( $w['spitzen_durchmesser'] ) ? $w['spitzen_durchmesser'] : 0,
				'winkel'          => isset( $w['winkel'] ) ? $w['winkel'] : 0,
				'bezeichnung'     => isset( $w['bezeichnung'] ) ? $w['bezeichnung'] : '',
			);
		}
		return array(
			'maschine'           => array(
				'max_spannhoehe_y'  => $cfg['maschine']['max_spannhoehe_y'],
				'spannzone_unten_y' => $cfg['maschine']['spannzone_unten_y'],
			),
			'grenzen'            => $cfg['grenzen'],
			'werkzeuge'          => $wz,
			'taschen_werkzeuge'  => self::taschen_werkzeuge( $cfg ),
			'griffkante_werkzeug' => (string) $cfg['standard']['griffkante'],
			'taschenrand_werkzeug' => (string) self::rand_werkzeug( $cfg ),
			'preise'             => self::preise( $einst ),
			'materialien'        => self::materialien( $einst ),
			'ui'                 => array(
				'max_hoehe_y' => (float) $einst['ui_max_hoehe'],
				'max_griffe'  => (int) $einst['max_griffe'],
			),
		);
	}

	/** Preise mit Standardwerten fuer neu hinzugekommene Posten (aeltere Einstellungen). */
	public static function preise( array $einst ) {
		$std = self::standard_einstellungen()['preise'];
		return array_map( 'floatval', array_merge( $std, isset( $einst['preise'] ) && is_array( $einst['preise'] ) ? $einst['preise'] : array() ) );
	}

	/**
	 * Holzarten mit Preis je m3. Aeltere Einstellungen hatten "satz" in Euro je m2 und mm Dicke;
	 * das entspricht satz * 1000 Euro je m3.
	 */
	public static function materialien( array $einst ) {
		$aus = array();
		foreach ( isset( $einst['materialien'] ) ? $einst['materialien'] : array() as $m ) {
			if ( ! isset( $m['m3'] ) ) {
				$m['m3'] = isset( $m['satz'] ) ? (float) $m['satz'] * 1000 : 0;
			}
			$m['m3'] = (float) $m['m3'];
			$m['dichte'] = isset( $m['dichte'] ) && (float) $m['dichte'] > 0 ? (float) $m['dichte'] : self::dichte_standard( isset( $m['name'] ) ? $m['name'] : '' );
			unset( $m['satz'] );
			$aus[] = $m;
		}
		return $aus;
	}

	/** Rohdichte lufttrocken in kg/m3 (Richtwerte), wie DICHTE in konfigurator-core.js. */
	public static function dichte_standard( $name ) {
		$d = array( 'Buche' => 720, 'Esche' => 690, 'Ahorn' => 630, 'Eiche' => 710, 'Nussbaum' => 640 );
		return isset( $d[ $name ] ) ? (float) $d[ $name ] : 700.0;
	}

	/** Ungefaehres Gewicht in kg (Brett minus Griffe), wie gewicht() in konfigurator-core.js. */
	public static function gewicht( array $s, array $einst, array $cfg = array() ) {
		$cfg    = $cfg ? $cfg : self::werkzeug_cfg( $einst );
		$b      = $s['brett'];
		$dichte = self::dichte_standard( $b['material'] );
		foreach ( self::materialien( $einst ) as $m ) {
			if ( $m['name'] === $b['material'] ) {
				$dichte = $m['dichte'];
			}
		}
		$vol = $b['laenge_x'] * $b['hoehe_y'] * $b['dicke_z'];
		foreach ( $s['elemente'] as $e ) {
			$vol -= max( 0, $e['breite'] * $e['hoehe'] * $e['tiefe'] - $e['breite'] * self::keil( $cfg, $e ) * $e['tiefe'] / 2 );
		}
		return max( 0, $vol ) * 1e-9 * $dichte;
	}

	public static function tan_grad( $g ) {
		return tan( $g * ( M_PI / 180.0 ) );
	}

	/** Keil, den der V-Fraeser beim Sloper abtraegt (0 ohne gueltigen Sloper) – wie keil() in JS. */
	public static function keil( array $cfg, array $el ) {
		$sl = isset( $el['sloper'] ) ? (float) $el['sloper'] : 0.0;
		if ( 0.0 == $sl || null === HBS_Hops_Generator::v_werkzeug( $cfg, $sl ) || ! ( $sl > 0 && $sl < 60 ) ) {
			return 0.0;
		}
		return $el['tiefe'] * self::tan_grad( $sl );
	}

	/** Gueltiges Werkzeug fuer die Oberkante (Radius- oder V-Fraeser), sonst Standard. */
	/** Abrundfraeser fuer den Taschenrand (standard.taschenrand), '' = Taschen nicht runden. */
	public static function rand_werkzeug( array $cfg ) {
		$nr = isset( $cfg['standard']['taschenrand'] ) && is_scalar( $cfg['standard']['taschenrand'] ) ? (string) $cfg['standard']['taschenrand'] : '';
		return '' !== $nr && isset( $cfg['werkzeuge'][ $nr ]['typ'] ) && 'radius' === $cfg['werkzeuge'][ $nr ]['typ'] ? $nr : '';
	}

	public static function kanten_werkzeug( array $cfg, $k ) {
		$k = ( is_string( $k ) || is_int( $k ) ) ? (string) $k : '';
		if ( '' !== $k && isset( $cfg['werkzeuge'][ $k ] ) && in_array( $cfg['werkzeuge'][ $k ]['typ'], array( 'radius', 'v' ), true ) ) {
			return $k;
		}
		return (string) $cfg['standard']['griffkante'];
	}

	private static function rnd( $v ) {
		// Wie Math.round(v*10)/10 in JS (rundet .5 Richtung +unendlich).
		return floor( $v * 10 + 0.5 ) / 10;
	}

	private static function box( array $el ) {
		return array( $el['x'] - $el['breite'] / 2, $el['y'] - $el['hoehe'] / 2, $el['x'] + $el['breite'] / 2, $el['y'] + $el['hoehe'] / 2 );
	}

	public static function werkzeug_fuer( array $cfg, array $el ) {
		$liste = self::taschen_werkzeuge( $cfg );
		foreach ( $liste as $nr ) {
			$w = $cfg['werkzeuge'][ $nr ];
			$d = $w['durchmesser'];
			$hf = $el['hoehe'] - self::keil( $cfg, $el );
			if ( $el['eckradius'] >= $d / 2 - self::EPS && min( $el['breite'], $hf ) >= $d + 1 && max( $el['breite'], $hf ) >= 2 * $d && $el['tiefe'] <= $w['schneidenlaenge'] - 2 ) {
				return $nr;
			}
		}
		return $liste[0];
	}

	/**
	 * Kundenzustand (JSON-String oder Array) streng einlesen.
	 *
	 * @return array{0:?array,1:string[]} [zustand, fehler]
	 */
	public static function lies_zustand( $roh, array $einst ) {
		$d = is_array( $roh ) ? $roh : json_decode( (string) $roh, true );
		if ( ! is_array( $d ) || ! isset( $d['brett'] ) || ! is_array( $d['brett'] ) || ! isset( $d['elemente'] ) || ! is_array( $d['elemente'] ) ) {
			return array( null, array( 'Die Konfiguration konnte nicht gelesen werden. Bitte Seite neu laden.' ) );
		}
		$fehler = array();
		$zahl   = function ( $v ) {
			return ( is_int( $v ) || is_float( $v ) || ( is_string( $v ) && is_numeric( $v ) ) ) && is_finite( (float) $v );
		};
		$b = array();
		foreach ( array( 'laenge_x', 'hoehe_y', 'dicke_z' ) as $k ) {
			if ( ! isset( $d['brett'][ $k ] ) || ! $zahl( $d['brett'][ $k ] ) ) {
				return array( null, array( 'Brettmaß fehlt.' ) );
			}
			$b[ $k ] = self::rnd( (float) $d['brett'][ $k ] );
		}
		$namen         = wp_list_pluck_safe( $einst['materialien'], 'name' );
		$b['material'] = isset( $d['brett']['material'] ) && is_string( $d['brett']['material'] ) ? $d['brett']['material'] : '';
		if ( ! in_array( $b['material'], $namen, true ) ) {
			$fehler[] = 'Bitte eine Holzart wählen.';
		}
		$elemente = array_values( $d['elemente'] );
		if ( count( $elemente ) > (int) $einst['max_griffe'] ) {
			return array( null, array( 'Maximal ' . (int) $einst['max_griffe'] . ' Griffe pro Brett.' ) );
		}
		$els = array();
		foreach ( $elemente as $i => $e ) {
			if ( ! is_array( $e ) ) {
				return array( null, array( 'Griff ' . ( $i + 1 ) . ' ist ungültig.' ) );
			}
			$el = array( 'name' => isset( $e['name'] ) && is_scalar( $e['name'] ) ? mb_substr( (string) $e['name'], 0, 40 ) : 'Griff ' . ( $i + 1 ) );
			foreach ( array( 'x', 'y', 'breite', 'hoehe', 'tiefe', 'eckradius' ) as $k ) {
				if ( ! isset( $e[ $k ] ) || ! $zahl( $e[ $k ] ) ) {
					return array( null, array( 'Griff ' . ( $i + 1 ) . ': Maß fehlt.' ) );
				}
				$el[ $k ] = self::rnd( (float) $e[ $k ] );
			}
			$el['sloper'] = 0.0;
			if ( isset( $e['sloper'] ) ) {
				if ( ! $zahl( $e['sloper'] ) ) {
					return array( null, array( 'Griff ' . ( $i + 1 ) . ': Sloper-Neigung ungültig.' ) );
				}
				$el['sloper'] = self::rnd( (float) $e['sloper'] );
			}
			$els[] = $el;
		}
		$cfg_w = self::werkzeug_cfg( $einst );
		$s     = array(
			'brett'      => $b,
			'griffkante' => ! empty( $d['griffkante'] ),
			'kante'      => self::kanten_werkzeug( $cfg_w, isset( $d['kante'] ) ? $d['kante'] : '' ),
			'fase_tiefe' => isset( $d['fase_tiefe'] ) && $zahl( $d['fase_tiefe'] ) ? self::rnd( (float) $d['fase_tiefe'] ) : 15.0,
			'elemente'   => $els,
		);
		if ( ! $els && ! $s['griffkante'] ) {
			$fehler[] = 'Das Brett braucht mindestens einen Griff oder die Griffkante.';
		}
		$max_y = min( (float) $einst['ui_max_hoehe'], (float) self::werkzeug_cfg( $einst )['maschine']['max_spannhoehe_y'] );
		if ( $b['hoehe_y'] > $max_y ) {
			$fehler[] = 'Bretthöhe maximal ' . $max_y . ' mm.';
		}
		return array( $s, $fehler );
	}

	/** Bestellung im Generator-Schema (Werkzeugwahl immer serverseitig). */
	public static function bestellung( array $s, array $cfg, $nummer = 'HB-ENTWURF' ) {
		$best = array(
			'bestellnummer' => HBS_Hops_Generator::ascii_text( $nummer, 30 ) ? HBS_Hops_Generator::ascii_text( $nummer, 30 ) : 'HB-ENTWURF',
			'brett'         => $s['brett'],
			'elemente'      => array(),
		);
		foreach ( $s['elemente'] as $i => $e ) {
			$name = HBS_Hops_Generator::ascii_text( $e['name'] );
			$t    = array(
				'typ'       => 'tasche',
				'name'      => '' !== $name ? $name : 'Griff ' . ( $i + 1 ),
				'x'         => $e['x'],
				'y'         => $e['y'],
				'breite'    => $e['breite'],
				'hoehe'     => $e['hoehe'],
				'tiefe'     => $e['tiefe'],
				'eckradius' => $e['eckradius'],
				'werkzeug'  => self::werkzeug_fuer( $cfg, $e ),
			);
			if ( ! empty( $e['sloper'] ) ) {
				$t['sloper'] = $e['sloper'];
			}
			$best['elemente'][] = $t;
		}
		if ( $s['griffkante'] ) {
			$nr = self::kanten_werkzeug( $cfg, isset( $s['kante'] ) ? $s['kante'] : '' );
			$k  = array( 'typ' => 'griffkante', 'name' => 'Griffkante oben', 'werkzeug' => $nr );
			if ( 'v' === $cfg['werkzeuge'][ $nr ]['typ'] ) {
				$k['fase_tiefe'] = isset( $s['fase_tiefe'] ) ? $s['fase_tiefe'] : 15.0;
			}
			$best['elemente'][] = $k;
		}
		$rand = self::rand_werkzeug( $cfg );
		if ( '' !== $rand ) {
			$best['taschenrand'] = $rand;
		}
		return $best;
	}

	/**
	 * Vollpruefung: Zustand lesen, Bestellung bauen, kompletten Generator laufen lassen (Stufe 1 + 2).
	 *
	 * @return array{ok:bool,fehler:string[],zustand:?array,bestellung:?array}
	 */
	public static function pruefe( $roh, array $einst ) {
		list( $s, $fehler ) = self::lies_zustand( $roh, $einst );
		if ( null === $s ) {
			return array( 'ok' => false, 'fehler' => $fehler, 'zustand' => null, 'bestellung' => null );
		}
		$cfg  = self::werkzeug_cfg( $einst );
		$best = self::bestellung( $s, $cfg );
		if ( $best['elemente'] ) {
			try {
				HBS_Hops_Generator::erzeuge( $best, $cfg );
			} catch ( HBS_Pruef_Fehler $e ) {
				$fehler = array_merge( $fehler, $e->fehler ? $e->fehler : array( $e->getMessage() ) );
			}
		}
		return array( 'ok' => ! $fehler, 'fehler' => $fehler, 'zustand' => $s, 'bestellung' => $best );
	}

	/** Preis (brutto) – gleiche Formel wie preis() in konfigurator-core.js. */
	/**
	 * Preis mit Aufschluesselung. Muss exakt der JS-Funktion preis() in konfigurator-core.js entsprechen.
	 *
	 * Holz: Volumen (m3) x Preis je m3 x Verschnittfaktor.
	 * Fertigung: Grundpreis + Oberflaeche (alle Seiten, m2) + Griffe + Aufschlaege.
	 * Laengenfaktor: 1 + Prozent/100 je 100 mm ueber/unter der Basislaenge (min. faktor_min),
	 * wirkt nur auf die Fertigung, weil das Holz schon mit der Laenge waechst.
	 */
	public static function preis_zeilen( array $s, array $einst, array $cfg = array() ) {
		$p  = self::preise( $einst );
		$b  = $s['brett'];
		$m3 = 0.0;
		foreach ( self::materialien( $einst ) as $m ) {
			if ( $m['name'] === $b['material'] ) {
				$m3 = $m['m3'];
			}
		}
		$l   = $b['laenge_x'] / 1000;
		$h   = $b['hoehe_y'] / 1000;
		$d   = $b['dicke_z'] / 1000;
		$vol = $l * $h * $d;
		$fl  = 2 * $l * $h + 2 * ( $l + $h ) * $d;
		$n   = count( $s['elemente'] );
		$tief = 0;
		$sl   = 0;
		foreach ( $s['elemente'] as $e ) {
			if ( $e['tiefe'] >= $p['tief_ab'] ) {
				++$tief;
			}
			if ( ! empty( $e['sloper'] ) ) {
				++$sl;
			}
		}
		$fert = array(
			array( 'grund', $p['grund'] ),
			array( 'oberflaeche', $fl * $p['oberflaeche'] ),
			array( 'griffe', $n * $p['je_griff'] + $tief * $p['je_griff_tief'] ),
		);
		if ( $sl ) {
			$fert[] = array( 'sloper', $sl * $p['je_sloper'] );
		}
		if ( ! empty( $s['griffkante'] ) ) {
			$fase = false;
			if ( $cfg ) {
				$w    = $cfg['werkzeuge'][ self::kanten_werkzeug( $cfg, isset( $s['kante'] ) ? $s['kante'] : '' ) ];
				$fase = 'v' === $w['typ'];
			}
			$fert[] = array( 'kante', $fase ? $p['kante_fase'] : $p['griffkante'] );
		}
		$summe_f = 0.0;
		foreach ( $fert as $z ) {
			$summe_f += $z[1];
		}
		$faktor = max( $p['faktor_min'], 1 + $p['laenge_prozent'] / 100 * ( $b['laenge_x'] - $p['laenge_basis'] ) / 100 );
		$zeilen = array_merge( array( array( 'holz', $vol * $m3 * $p['verschnitt'] ) ), $fert );
		$zeilen[] = array( 'laenge', $summe_f * ( $faktor - 1 ) );
		$summe = 0.0;
		foreach ( $zeilen as $z ) {
			$summe += $z[1];
		}
		return array(
			'zeilen' => $zeilen,
			'faktor' => $faktor,
			'summe'  => ceil( round( $summe, 6 ) ) - 0.1,
		);
	}

	public static function preis( array $s, array $einst, array $cfg = array() ) {
		return self::preis_zeilen( $s, $einst, $cfg ? $cfg : self::werkzeug_cfg( $einst ) )['summe'];
	}

	/** Kurzbeschreibung fuer Warenkorb, Bestellung, E-Mail. */
	public static function zusammenfassung( array $s, array $cfg = array() ) {
		$f = function ( $v ) {
			return str_replace( '.', ',', rtrim( rtrim( sprintf( '%.1f', $v ), '0' ), '.' ) );
		};
		$n     = count( $s['elemente'] );
		$sl    = 0;
		foreach ( $s['elemente'] as $e ) {
			if ( ! empty( $e['sloper'] ) ) {
				++$sl;
			}
		}
		$kante = 'ohne';
		if ( $s['griffkante'] ) {
			$kante = 'gerundet';
			if ( $cfg ) {
				$w     = $cfg['werkzeuge'][ self::kanten_werkzeug( $cfg, isset( $s['kante'] ) ? $s['kante'] : '' ) ];
				$kante = 'v' === $w['typ'] ? 'Fase ' . $f( $w['winkel'] / 2 ) . '°, ' . $f( isset( $s['fase_tiefe'] ) ? $s['fase_tiefe'] : 15 ) . ' mm tief' : 'gerundet R' . $f( $w['radius'] );
			}
		}
		return array(
			'Maße'       => $f( $s['brett']['laenge_x'] ) . ' × ' . $f( $s['brett']['hoehe_y'] ) . ' × ' . $f( $s['brett']['dicke_z'] ) . ' mm',
			'Holz'       => $s['brett']['material'],
			'Griffe'     => $n . ' ' . ( 1 === $n ? 'Griff' : 'Griffe' ) . ( $sl ? ', davon ' . $sl . ' Sloper' : '' ),
			'Oberkante'  => $kante,
		);
	}

	/** Gewicht als Text, z. B. "ca. 2,4 kg". */
	public static function gewicht_text( $kg ) {
		return 'ca. ' . str_replace( '.', ',', sprintf( '%.1f', $kg ) ) . ' kg';
	}
}

/** wp_list_pluck ohne WordPress (fuer CLI-Tests). */
function wp_list_pluck_safe( $liste, $feld ) {
	$out = array();
	foreach ( (array) $liste as $x ) {
		if ( is_array( $x ) && isset( $x[ $feld ] ) ) {
			$out[] = $x[ $feld ];
		}
	}
	return $out;
}
