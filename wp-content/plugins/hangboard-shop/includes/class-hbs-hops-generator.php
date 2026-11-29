<?php
/**
 * HOPS-Generator (PHP-Port von tools/hops-generator/hops_generator.py).
 *
 * Bestellung (Array aus JSON) -> NC-HOPS .hop fuer Holz-Her Evolution 7405 (HOPS 6.6).
 *
 * WICHTIG: Dieser Port muss Byte fuer Byte dieselbe .hop-Datei erzeugen wie das
 * Python-Original. Das prueft tests/parity/run_parity.py mit Zufallsbestellungen.
 * Aenderungen an der Fraeslogik immer in BEIDEN Dateien machen und den Paritaetstest laufen lassen.
 *
 * Koordinaten: X0 linke Brettkante, Y0 untere Brettkante (Spannseite), Z0 Oberflaeche, Tiefen negativ.
 * SICHERHEIT: Ausgabe ist ein Vorschlag. Immer in HOPS simulieren und zuerst in MDF fraesen.
 *
 * @package HangboardShop
 */

defined( 'ABSPATH' ) || defined( 'HBS_CLI' ) || exit;

/**
 * Bestellung oder Ergebnis verletzt eine Grenze. Es wird KEINE Datei erzeugt.
 */
class HBS_Pruef_Fehler extends Exception {
	/** @var string[] */
	public $fehler = array();

	public function __construct( $titel, array $fehler = array() ) {
		$this->fehler = $fehler;
		parent::__construct( $fehler ? $titel . ":\n  - " . implode( "\n  - ", $fehler ) : $titel );
	}
}

/**
 * Sammelt Befehle und protokolliert jede Bewegung fuer die Nachpruefung.
 */
class HBS_Hops_Programm {
	public $zeilen     = array();
	public $bewegungen = array(); // [op, x, y, z]
	public $sicher_z;
	public $pos = null;
	public $op  = '';

	public function __construct( $sicher_z ) {
		$this->sicher_z = (float) $sicher_z;
	}

	public function werkzeug( $cmd, $nr, array $wz ) {
		$this->zeilen[] = sprintf(
			"%s (%s,%d,%d,%d,%d,_ANF,'1')",
			$cmd, $nr, (int) $wz['eintauch'], (int) $wz['vorschub'], (int) $wz['austauch'], (int) $wz['drehzahl']
		);
	}

	public function sp( $x, $y, $z ) {
		$this->zeilen[] = sprintf( 'SP (%s,%s,%s,0,0,_ANF,%s)', HBS_Hops_Generator::f( $x ), HBS_Hops_Generator::f( $y ), HBS_Hops_Generator::f( $z ), implode( ',', array_fill( 0, 17, '0' ) ) );
		$this->merke( $x, $y, $z );
	}

	public function g01( $x, $y, $z ) {
		if ( null !== $this->pos && abs( $this->pos[0] - $x ) < 1e-6 && abs( $this->pos[1] - $y ) < 1e-6 && abs( $this->pos[2] - $z ) < 1e-6 ) {
			return; // Nulllaenge weglassen.
		}
		$this->zeilen[] = sprintf( 'G01 (%s,%s,%s,0,0,0)', HBS_Hops_Generator::f( $x ), HBS_Hops_Generator::f( $y ), HBS_Hops_Generator::f( $z ) );
		$this->merke( $x, $y, $z );
	}

	/** Kreisbogen im Uhrzeigersinn, Mittelpunkt absolut. */
	public function g02c( $x, $y, $z, $mx, $my ) {
		$f              = array( 'HBS_Hops_Generator', 'f' );
		$this->zeilen[] = sprintf( 'G02C (%s,%s,%s,%s,%s,0,0,0,0)', $f( $x ), $f( $y ), $f( $z ), $f( $mx ), $f( $my ) );
		$r              = hypot( $x - $mx, $y - $my );
		$r0             = hypot( $this->pos[0] - $mx, $this->pos[1] - $my );
		if ( abs( $r - $r0 ) > 0.01 ) {
			throw new HBS_Pruef_Fehler( $this->op . ': Bogen mit ungleichem Radius' );
		}
		$a0   = atan2( $this->pos[1] - $my, $this->pos[0] - $mx );
		$a1   = atan2( $y - $my, $x - $mx );
		$span = HBS_Hops_Generator::pymod( $a0 - $a1, 2 * M_PI );
		$n    = max( 1, (int) ( ( $span * ( 180.0 / M_PI ) ) / 3 ) );
		$z0   = $this->pos[2];
		for ( $i = 1; $i < $n; $i++ ) {
			$a                  = $a0 - $span * $i / $n;
			$this->bewegungen[] = array( $this->op, $mx + $r * cos( $a ), $my + $r * sin( $a ), $z0 + ( $z - $z0 ) * $i / $n );
		}
		$this->merke( $x, $y, $z );
	}

	public function ep() {
		$this->zeilen[] = 'EP (0,_ANF,0)';
		$this->pos      = null;
	}

	private function merke( $x, $y, $z ) {
		$this->pos          = array( $x, $y, $z );
		$this->bewegungen[] = array( $this->op, $x, $y, $z );
	}
}

/**
 * Der Generator selbst. Alle Methoden statisch, keine WordPress-Abhaengigkeit.
 */
class HBS_Hops_Generator {

	const VERSION = '0.1.0';

	/** Zahl wie in HOPS-Beispielen: max. 3 Nachkommastellen, ohne Nullen am Ende. */
	public static function f( $v ) {
		$v = (float) $v;
		if ( ! is_finite( $v ) ) {
			throw new HBS_Pruef_Fehler( 'Ungültige Zahl im Ergebnis' );
		}
		$s = rtrim( rtrim( sprintf( '%.3f', $v ), '0' ), '.' );
		return ( '-0' === $s || '' === $s ) ? '0' : $s;
	}

	/** Python-Modulo fuer Floats (Ergebnis hat das Vorzeichen des Divisors). */
	public static function pymod( $a, $b ) {
		$m = fmod( $a, $b );
		if ( 0.0 != $m ) {
			if ( ( $b < 0 ) !== ( $m < 0 ) ) {
				$m += $b;
			}
		} else {
			$m = ( $b < 0 ) ? -0.0 : 0.0;
		}
		return $m;
	}

	/** Nur einfache ASCII-Zeichen (keine Umlaute, keine Hochkommas). */
	public static function ascii_text( $s, $maxlen = 40 ) {
		$s       = str_replace( array( 'ä', 'ö', 'ü', 'Ä', 'Ö', 'Ü', 'ß' ), array( 'ae', 'oe', 'ue', 'Ae', 'Oe', 'Ue', 'ss' ), (string) $s );
		$s       = preg_replace( '/[^a-zA-Z0-9\-_. ]/', '', $s );
		return trim( substr( $s, 0, $maxlen ), " \t\n\r\0\x0B" );
	}

	private static function zahl( array $d, $key, $ctx ) {
		$v = isset( $d[ $key ] ) ? $d[ $key ] : null;
		if ( is_bool( $v ) || ! ( is_int( $v ) || is_float( $v ) ) || ! is_finite( (float) $v ) ) {
			throw new HBS_Pruef_Fehler( sprintf( "%s: '%s' fehlt oder ist keine Zahl", $ctx, $key ) );
		}
		return (float) $v;
	}

	private static function g( $v ) {
		// Kurze Zahl fuer Meldungen (wie Python %g, deutsch mit Komma).
		$s = rtrim( rtrim( sprintf( '%.2f', $v ), '0' ), '.' );
		return str_replace( '.', ',', $s );
	}

	/**
	 * Stufe 1: Bestellung pruefen. Gibt [brett, taschen, kanten] zurueck oder wirft HBS_Pruef_Fehler.
	 * Die Elemente werden dabei normalisiert (Name ASCII, Werkzeug gesetzt, Zahlen als float).
	 */
	public static function pruefe_bestellung( array &$best, array $cfg ) {
		$fehler = array();
		$g      = $cfg['grenzen'];
		$m      = $cfg['maschine'];
		$b      = ( isset( $best['brett'] ) && is_array( $best['brett'] ) ) ? $best['brett'] : array();
		foreach ( array( 'laenge_x', 'hoehe_y', 'dicke_z' ) as $k ) {
			$b[ $k ] = self::zahl( $b, $k, 'Brett' );
		}
		if ( ! ( $g['brett_x_min'] <= $b['laenge_x'] && $b['laenge_x'] <= $g['brett_x_max'] ) ) {
			$fehler[] = sprintf( 'Brettlänge %s mm außerhalb %s–%s mm', self::g( $b['laenge_x'] ), self::g( $g['brett_x_min'] ), self::g( $g['brett_x_max'] ) );
		}
		if ( ! ( $g['brett_y_min'] <= $b['hoehe_y'] && $b['hoehe_y'] <= $m['max_spannhoehe_y'] ) ) {
			$fehler[] = sprintf( 'Bretthöhe %s mm außerhalb %s–%s mm (Spannhöhe)', self::g( $b['hoehe_y'] ), self::g( $g['brett_y_min'] ), self::g( $m['max_spannhoehe_y'] ) );
		}
		if ( ! ( $g['brett_z_min'] <= $b['dicke_z'] && $b['dicke_z'] <= $g['brett_z_max'] ) ) {
			$fehler[] = sprintf( 'Brettdicke %s mm außerhalb %s–%s mm', self::g( $b['dicke_z'] ), self::g( $g['brett_z_min'] ), self::g( $g['brett_z_max'] ) );
		}

		if ( ! isset( $best['elemente'] ) || ! is_array( $best['elemente'] ) || ! $best['elemente'] || array_values( $best['elemente'] ) !== $best['elemente'] ) {
			throw new HBS_Pruef_Fehler( 'Keine Elemente in der Bestellung' );
		}
		$taschen = array();
		$kanten  = array();
		foreach ( $best['elemente'] as $i => &$el ) {
			if ( ! is_array( $el ) ) {
				throw new HBS_Pruef_Fehler( 'Element ' . ( $i + 1 ) . ' ist ungültig' );
			}
			$name       = isset( $el['name'] ) && is_scalar( $el['name'] ) ? (string) $el['name'] : '';
			$el['name'] = self::ascii_text( $name );
			if ( '' === $el['name'] ) {
				$el['name'] = 'Element ' . ( $i + 1 );
			}
			$typ = isset( $el['typ'] ) ? $el['typ'] : null;
			if ( isset( $el['werkzeug'] ) && is_scalar( $el['werkzeug'] ) ) {
				$nr = (string) $el['werkzeug'];
			} else {
				$nr = ( is_string( $typ ) && isset( $cfg['standard'][ $typ ] ) ) ? (string) $cfg['standard'][ $typ ] : '';
			}
			$wz             = isset( $cfg['werkzeuge'][ $nr ] ) ? $cfg['werkzeuge'][ $nr ] : null;
			$el['werkzeug'] = $nr;
			$ctx            = $el['name'];
			if ( 'tasche' !== $typ && 'griffkante' !== $typ ) {
				$fehler[] = sprintf( '%s: unbekannter Typ', $ctx );
				continue;
			}
			if ( null === $wz ) {
				$fehler[] = sprintf( '%s: Werkzeug %s nicht in Werkzeugliste', $ctx, $nr );
				continue;
			}
			if ( 'tasche' === $typ ) {
				if ( 'schaft' !== $wz['typ'] ) {
					$fehler[] = sprintf( '%s: Werkzeug %s ist kein Schaftfräser', $ctx, $nr );
					continue;
				}
				foreach ( array( 'x', 'y', 'breite', 'hoehe', 'tiefe', 'eckradius' ) as $k ) {
					$el[ $k ] = self::zahl( $el, $k, $ctx );
				}
				$d = $wz['durchmesser'];
				$r = $wz['durchmesser'] / 2.0;
				if ( $el['eckradius'] < $r - 1e-9 ) {
					$fehler[] = sprintf( '%s: Eckradius %s mm < Fräserradius %s mm', $ctx, self::g( $el['eckradius'] ), self::g( $r ) );
				}
				if ( $el['eckradius'] > min( $el['breite'], $el['hoehe'] ) / 2.0 + 1e-9 ) {
					$fehler[] = sprintf( '%s: Eckradius größer als halbe Griffbreite/-höhe', $ctx );
				}
				if ( min( $el['breite'], $el['hoehe'] ) < $d + 1 ) {
					$fehler[] = sprintf( '%s: Griff schmaler als Fräser-D + 1 mm (%s mm)', $ctx, self::g( $d + 1 ) );
				}
				if ( max( $el['breite'], $el['hoehe'] ) < 2 * $d ) {
					$fehler[] = sprintf( '%s: Griff zu klein zum Eintauchen (längere Seite < 2 × D)', $ctx );
				}
				if ( $el['tiefe'] <= 0 ) {
					$fehler[] = sprintf( '%s: Tiefe muss > 0 sein', $ctx );
				}
				if ( $el['tiefe'] > $b['dicke_z'] - $g['min_restboden'] ) {
					$fehler[] = sprintf( '%s: Tiefe %s mm lässt weniger als %s mm Restboden', $ctx, self::g( $el['tiefe'] ), self::g( $g['min_restboden'] ) );
				}
				if ( $el['tiefe'] > $wz['schneidenlaenge'] - 2 ) {
					$fehler[] = sprintf( '%s: Tiefe %s mm > Schneidenlänge − 2 mm', $ctx, self::g( $el['tiefe'] ) );
				}
				$x0   = $el['x'] - $el['breite'] / 2;
				$x1   = $el['x'] + $el['breite'] / 2;
				$y0   = $el['y'] - $el['hoehe'] / 2;
				$y1   = $el['y'] + $el['hoehe'] / 2;
				$rand = $g['min_randabstand'];
				if ( $x0 < $rand || $x1 > $b['laenge_x'] - $rand ) {
					$fehler[] = sprintf( '%s: zu nah an linker/rechter Kante (min. %s mm)', $ctx, self::g( $rand ) );
				}
				if ( $y1 > $b['hoehe_y'] - $rand ) {
					$fehler[] = sprintf( '%s: zu nah an oberer Kante (min. %s mm)', $ctx, self::g( $rand ) );
				}
				if ( $y0 < max( $rand, $m['spannzone_unten_y'] ) ) {
					$fehler[] = $m['spannzone_unten_y'] > $rand
						? sprintf( '%s: ragt in Spannzone unten (Y < %s mm)', $ctx, self::g( $m['spannzone_unten_y'] ) )
						: sprintf( '%s: zu nah an unterer Kante (min. %s mm)', $ctx, self::g( $rand ) );
				}
				$el['_box'] = array( $x0, $y0, $x1, $y1 );
				$taschen[]  = &$el;
			} else {
				if ( 'radius' !== $wz['typ'] ) {
					$fehler[] = sprintf( '%s: Werkzeug %s ist kein Radiusfräser', $ctx, $nr );
					continue;
				}
				$tz = isset( $el['tiefe_zusatz'] ) ? $el['tiefe_zusatz'] : 0.0;
				if ( is_bool( $tz ) || ! is_numeric( $tz ) ) {
					throw new HBS_Pruef_Fehler( $ctx . ': tiefe_zusatz ist keine Zahl' );
				}
				$el['tiefe_zusatz'] = (float) $tz;
				if ( ! ( 0 <= $el['tiefe_zusatz'] && $el['tiefe_zusatz'] <= 0.5 ) ) {
					$fehler[] = sprintf( '%s: tiefe_zusatz nur 0–0,5 mm', $ctx );
				}
				$richtung = isset( $el['richtung'] ) ? $el['richtung'] : 'minus_x';
				if ( 'plus_x' !== $richtung && 'minus_x' !== $richtung ) {
					$fehler[] = sprintf( '%s: richtung muss plus_x oder minus_x sein', $ctx );
				}
				if ( $wz['radius'] > $b['dicke_z'] - $g['min_restboden'] ) {
					$fehler[] = sprintf( '%s: Radius zu groß für Brettdicke', $ctx );
				}
				$kanten[] = &$el;
			}
		}
		unset( $el );
		if ( count( $kanten ) > 1 ) {
			$fehler[] = 'Nur eine Griffkante pro Brett erlaubt';
		}
		$nt = count( $taschen );
		for ( $i = 0; $i < $nt; $i++ ) {
			for ( $j = $i + 1; $j < $nt; $j++ ) {
				$a    = $taschen[ $i ]['_box'];
				$c    = $taschen[ $j ]['_box'];
				$abst = max( $c[0] - $a[2], $a[0] - $c[2], $c[1] - $a[3], $a[1] - $c[3] );
				if ( $abst < $g['min_steg'] ) {
					$fehler[] = sprintf( '%s / %s: Steg %s mm < %s mm', $taschen[ $i ]['name'], $taschen[ $j ]['name'], str_replace( '.', ',', sprintf( '%.1f', $abst ) ), self::g( $g['min_steg'] ) );
				}
			}
		}
		foreach ( $kanten as $k ) {
			$rk = $cfg['werkzeuge'][ $k['werkzeug'] ]['radius'];
			foreach ( $taschen as $t ) {
				if ( $t['_box'][3] > $b['hoehe_y'] - $rk - $g['min_steg'] ) {
					$fehler[] = sprintf( '%s: zu nah an der Griffkante (Radius %s + Steg %s mm)', $t['name'], self::g( $rk ), self::g( $g['min_steg'] ) );
				}
			}
		}
		if ( $fehler ) {
			throw new HBS_Pruef_Fehler( 'Bestellung abgelehnt', $fehler );
		}
		$best['brett'] = $b;
		// Kopien ohne Referenzen zurueckgeben.
		$t_out = array();
		foreach ( $taschen as $t ) {
			$t_out[] = $t;
		}
		$k_out = array();
		foreach ( $kanten as $k ) {
			$k_out[] = $k;
		}
		return array( $b, $t_out, $k_out );
	}

	/** Konzentrische Bahnen (innen -> aussen) fuer eine Rechtecktasche mit Eckradius. */
	public static function tasche_bahnen( array $el, array $wz ) {
		$r        = $wz['durchmesser'] / 2.0;
		$w        = $el['breite'];
		$h        = $el['hoehe'];
		$rc       = $el['eckradius'];
		$min_halb = min( $w, $h ) / 2.0;
		$stufe_max = $wz['durchmesser'] * $wz['ueberlappung'];
		$n        = max( 1, (int) ceil( ( $min_halb - $r ) / $stufe_max - 1e-9 ) );
		$stufe    = ( $min_halb - $r ) / $n;
		$bahnen   = array();
		for ( $k = $n; $k >= 0; $k-- ) {
			$inset    = $r + $k * $stufe;
			$a        = max( $w / 2.0 - $inset, 0.0 );
			$bb       = max( $h / 2.0 - $inset, 0.0 );
			$c        = max( $rc - $inset, 0.0 );
			$bahnen[] = array( $a, $bb, min( $c, $a, $bb ) );
		}
		return array( $bahnen, $stufe );
	}

	/** Eine Bahn im Uhrzeigersinn, Start/Ende oben Mitte. */
	private static function schleife( HBS_Hops_Programm $p, $cx, $cy, $a, $b, $c, $z ) {
		$p->g01( $cx, $cy + $b, $z );
		if ( 0.0 == $a && 0.0 == $b ) {
			return;
		}
		$p->g01( $cx + $a - $c, $cy + $b, $z );
		if ( $c > 0 ) {
			$p->g02c( $cx + $a, $cy + $b - $c, $z, $cx + $a - $c, $cy + $b - $c );
		}
		$p->g01( $cx + $a, $cy - $b + $c, $z );
		if ( $c > 0 ) {
			$p->g02c( $cx + $a - $c, $cy - $b, $z, $cx + $a - $c, $cy - $b + $c );
		}
		$p->g01( $cx - $a + $c, $cy - $b, $z );
		if ( $c > 0 ) {
			$p->g02c( $cx - $a, $cy - $b + $c, $z, $cx - $a + $c, $cy - $b + $c );
		}
		$p->g01( $cx - $a, $cy + $b - $c, $z );
		if ( $c > 0 ) {
			$p->g02c( $cx - $a + $c, $cy + $b, $z, $cx - $a + $c, $cy + $b - $c );
		}
		$p->g01( $cx, $cy + $b, $z );
	}

	private static function fraese_tasche( HBS_Hops_Programm $p, array $el, array $wz ) {
		$cx     = $el['x'];
		$cy     = $el['y'];
		$r      = $wz['durchmesser'] / 2.0;
		list( $bahnen ) = self::tasche_bahnen( $el, $wz );
		$n_z    = (int) ceil( $el['tiefe'] / $wz['max_zustellung'] - 1e-9 );
		$tiefen = array();
		for ( $i = 0; $i < $n_z; $i++ ) {
			$tiefen[] = -$el['tiefe'] * ( $i + 1 ) / $n_z;
		}
		if ( $el['breite'] >= $el['hoehe'] ) {
			$l  = $el['breite'] / 2.0 - $r;
			$p1 = array( $cx - $l, $cy );
			$p2 = array( $cx + $l, $cy );
		} else {
			$l  = $el['hoehe'] / 2.0 - $r;
			$p1 = array( $cx, $cy - $l );
			$p2 = array( $cx, $cy + $l );
		}
		$tan_a    = tan( $wz['rampenwinkel'] * ( M_PI / 180.0 ) );
		$z_vorher = 0.0;
		foreach ( $tiefen as $z ) {
			$z_start = $z_vorher + ( 0.0 == $z_vorher ? $p->sicher_z : 1.0 );
			$p->sp( $p1[0], $p1[1], $z_start );
			$rest   = ( $z_start - $z ) / $tan_a;
			$akt    = $p1;
			$ziel   = $p2;
			$zz     = $z_start;
			$fertig = false;
			for ( $it = 0; $it < 200; $it++ ) {
				$seg = hypot( $ziel[0] - $akt[0], $ziel[1] - $akt[1] );
				if ( $rest <= $seg ) {
					$t   = $rest / $seg;
					$akt = array( $akt[0] + ( $ziel[0] - $akt[0] ) * $t, $akt[1] + ( $ziel[1] - $akt[1] ) * $t );
					$p->g01( $akt[0], $akt[1], $z );
					$fertig = true;
					break;
				}
				$rest -= $seg;
				$zz   -= $seg * $tan_a;
				$p->g01( $ziel[0], $ziel[1], $zz );
				$neu  = ( $ziel[0] == $p2[0] && $ziel[1] == $p2[1] ) ? $p1 : $p2;
				$akt  = $ziel;
				$ziel = $neu;
			}
			if ( ! $fertig ) {
				throw new HBS_Pruef_Fehler( $el['name'] . ': Rampe konnte nicht berechnet werden' );
			}
			foreach ( $bahnen as $bahn ) {
				self::schleife( $p, $cx, $cy, $bahn[0], $bahn[1], $bahn[2], $z );
			}
			$p->g01( $p->pos[0], $p->pos[1], $p->sicher_z );
			$p->ep();
			$z_vorher = $z;
		}
		return array( $n_z, count( $bahnen ) );
	}

	/** Obere Vorderkante (Y = DY) mit Abrundfraeser runden, ueber die ganze Laenge. */
	private static function fraese_griffkante( HBS_Hops_Programm $p, array $el, array $wz, array $brett ) {
		$dx     = $brett['laenge_x'];
		$dy     = $brett['hoehe_y'];
		$rr     = $wz['radius'];
		$y_nenn = $dy + $wz['spitzen_durchmesser'] / 2.0;
		$z      = -( $rr + ( isset( $el['tiefe_zusatz'] ) ? $el['tiefe_zusatz'] : 0.0 ) );
		$frei   = $wz['durchmesser'] / 2.0 + 5.0;
		$xa     = -$frei;
		$xe     = $dx + $frei;
		if ( ( isset( $el['richtung'] ) ? $el['richtung'] : 'minus_x' ) === 'minus_x' ) {
			list( $xa, $xe ) = array( $xe, $xa );
		}
		$ys = $wz['vorschnitt'] > 0 ? array( $y_nenn + $wz['vorschnitt'], $y_nenn ) : array( $y_nenn );
		foreach ( $ys as $y ) {
			$p->sp( $xa, $y, $p->sicher_z );
			$p->g01( $xa, $y, $z );
			$p->g01( $xe, $y, $z );
			$p->g01( $xe, $y, $p->sicher_z );
			$p->ep();
		}
	}

	/** Stufe 2: unabhaengige Pruefung auf den erzeugten Bewegungen. */
	private static function pruefe_ergebnis( HBS_Hops_Programm $p, array $b, array $taschen, array $kanten, array $cfg ) {
		$fehler    = array();
		$sz        = $cfg['maschine']['sicherheitshoehe_z'];
		$max_tiefe = $b['dicke_z'] - $cfg['grenzen']['min_restboden'];
		foreach ( $p->bewegungen as $bw ) {
			list( $op, , , $z ) = $bw;
			if ( $z > $sz + 1e-6 ) {
				$fehler[] = sprintf( '%s: Z %.3f über Sicherheitshöhe', $op, $z );
			}
			if ( $z < -$max_tiefe - 1e-6 ) {
				$fehler[] = sprintf( '%s: Z %.3f tiefer als erlaubt (%.1f)', $op, $z, -$max_tiefe );
			}
		}
		foreach ( $taschen as $t ) {
			$wz = $cfg['werkzeuge'][ $t['werkzeug'] ];
			$r  = $wz['durchmesser'] / 2.0;
			list( $x0, $y0, $x1, $y1 ) = $t['_box'];
			foreach ( $p->bewegungen as $bw ) {
				list( $op, $x, $y, $z ) = $bw;
				if ( $op !== $t['name'] || $z >= 0 ) {
					continue;
				}
				if ( $x - $r < $x0 - 1e-3 || $x + $r > $x1 + 1e-3 || $y - $r < $y0 - 1e-3 || $y + $r > $y1 + 1e-3 ) {
					$fehler[] = sprintf( '%s: Fräser verlässt Tasche bei X%.3f Y%.3f', $op, $x, $y );
				}
				if ( $z < -$t['tiefe'] - 1e-6 ) {
					$fehler[] = sprintf( '%s: tiefer als bestellt', $op );
				}
			}
		}
		foreach ( $kanten as $k ) {
			$wz = $cfg['werkzeuge'][ $k['werkzeug'] ];
			foreach ( $p->bewegungen as $bw ) {
				list( $op, , $y, $z ) = $bw;
				if ( $op === $k['name'] && $z < 0 ) {
					if ( $y - $wz['spitzen_durchmesser'] / 2.0 < $b['hoehe_y'] - 1e-6 ) {
						$fehler[] = sprintf( '%s: Spitze ragt ins Brett (Y %.3f)', $op, $y );
					}
					if ( $z < -( $wz['radius'] + 0.5 ) - 1e-6 ) {
						$fehler[] = sprintf( '%s: zu tief', $op );
					}
				}
			}
		}
		if ( preg_match( '/[^\x00-\x7F]/', implode( "\r\n", $p->zeilen ) ) ) {
			$fehler[] = 'Nicht-ASCII-Zeichen im Programm';
		}
		if ( $fehler ) {
			throw new HBS_Pruef_Fehler( 'Ergebnisprüfung fehlgeschlagen', array_slice( $fehler, 0, 20 ) );
		}
	}

	private static function kopf( array $best, array $b, array $cfg ) {
		$m    = $cfg['maschine'];
		$nr   = isset( $best['bestellnummer'] ) && is_scalar( $best['bestellnummer'] ) ? (string) $best['bestellnummer'] : 'HANGBOARD';
		$name = self::ascii_text( $nr, 30 );
		if ( '' === $name ) {
			$name = 'HANGBOARD';
		}
		$mat = isset( $b['material'] ) && is_scalar( $b['material'] ) ? (string) $b['material'] : '';
		$kom = self::ascii_text( sprintf( 'Hangboard %s %s gen %s', $name, $mat, self::VERSION ), 60 );
		$z   = array(
			';MAKROTYP=0',
			';INSTVERSION=',
			';EXEVERSION=' . $m['hops_version'] . '[Hops.exe]',
			';BILD=',
			';INFO=Milling',
			';WZGV=' . $m['wzgv'],
			';WZGVCONFIG=',
			';MASCHINE=HOLZHER',
			';NCNAME=' . $name,
			';KOMMENTAR=' . $kom,
			';DX=0',
			';DY=0',
			';DZ=0',
			';DIALOGDLL=Dialoge.dll',
			';DIALOGPROC=StandardFormAnzeigen',
			';DIALOGKIND=0',
			';AUTOSCRIPTSTART=1',
			';BUTTONBILD=',
			';DIMENSION_UNIT=0',
			'VARS',
			'   DX := ' . self::f( $b['laenge_x'] ) . ';*VAR*Dimension X',
			'   DY := ' . self::f( $b['hoehe_y'] ) . ';*VAR*Dimension Y',
			'   DZ := ' . self::f( $b['dicke_z'] ) . ';*VAR*Dimension Z',
			'START',
			"Fertigteil (DX,DY,DZ,0,0,0.00,0.00,0.00,'',0,0,0)",
		);
		if ( ! empty( $m['park_makro'] ) ) {
			$z[] = $m['park_makro'];
		}
		return array( $z, $name );
	}

	/**
	 * Erzeugt das Programm.
	 *
	 * @return array{text:string,name:string,programm:HBS_Hops_Programm,brett:array,taschen:array,kanten:array,bericht:string[]}
	 * @throws HBS_Pruef_Fehler Wenn eine Grenze verletzt ist.
	 */
	public static function erzeuge( array $best, array $cfg ) {
		list( $b, $taschen, $kanten ) = self::pruefe_bestellung( $best, $cfg );
		$m       = $cfg['maschine'];
		$p       = new HBS_Hops_Programm( $m['sicherheitshoehe_z'] );
		$bericht = array();
		$sortiert = $taschen;
		usort(
			$sortiert,
			function ( $x, $y ) {
				return strcmp( $x['werkzeug'], $y['werkzeug'] );
			}
		);
		$aktuelles = null;
		foreach ( array_merge( $sortiert, $kanten ) as $el ) {
			$wz = $cfg['werkzeuge'][ $el['werkzeug'] ];
			if ( $el['werkzeug'] !== $aktuelles ) {
				$p->werkzeug( $m['werkzeugbefehl'], $el['werkzeug'], $wz );
				$aktuelles = $el['werkzeug'];
			}
			$p->op = $el['name'];
			if ( 'tasche' === $el['typ'] ) {
				list( $n_z, $n_b ) = self::fraese_tasche( $p, $el, $wz );
				$bericht[]         = sprintf(
					'%s: Tasche %s×%s T%s R%s mit WZ %s, %d Zustellungen, %d Bahnen je Ebene',
					$el['name'], self::g( $el['breite'] ), self::g( $el['hoehe'] ), self::g( $el['tiefe'] ), self::g( $el['eckradius'] ), $el['werkzeug'], $n_z, $n_b
				);
			} else {
				self::fraese_griffkante( $p, $el, $wz, $b );
				$bericht[] = sprintf(
					'%s: Griffkante R%s oben (Y=%s) mit WZ %s, %s',
					$el['name'], self::g( $wz['radius'] ), self::g( $b['hoehe_y'] ), $el['werkzeug'], $wz['vorschnitt'] > 0 ? 'Vor- + Fertigschnitt' : '1 Schnitt'
				);
			}
		}
		self::pruefe_ergebnis( $p, $b, $taschen, $kanten, $cfg );
		list( $kz, $name ) = self::kopf( $best, $b, $cfg );
		$text              = implode( "\r\n", array_merge( $kz, $p->zeilen ) ) . "\r\n";
		return array(
			'text'     => $text,
			'name'     => $name,
			'programm' => $p,
			'brett'    => $b,
			'taschen'  => $taschen,
			'kanten'   => $kanten,
			'bericht'  => $bericht,
		);
	}

	/** SVG-Vorschau mit Fraesbahnen (nur Orientierung). */
	public static function svg_vorschau( array $erg, array $cfg ) {
		$b    = $erg['brett'];
		$s    = 1.5;
		$rand = 20;
		$w    = $b['laenge_x'] * $s + 2 * $rand;
		$h    = $b['hoehe_y'] * $s + 2 * $rand + 30;
		$fy   = function ( $y ) use ( $rand, $b, $s ) {
			return $rand + 30 + ( $b['hoehe_y'] - $y ) * $s;
		};
		$fx   = function ( $x ) use ( $rand, $s ) {
			return $rand + $x * $s;
		};
		$o    = array();
		$o[]  = sprintf( '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d" font-family="sans-serif" font-size="11">', $w, $h, $w, $h );
		$o[]  = '<rect width="100%" height="100%" fill="white"/>';
		$o[]  = sprintf( '<text x="%d" y="16">Vorschau (nur Orientierung, nicht massgeblich) - Ansicht auf Sichtseite, Y nach oben</text>', $rand );
		$o[]  = sprintf( '<rect x="%g" y="%g" width="%g" height="%g" fill="#f3e3c3" stroke="black"/>', $fx( 0 ), $fy( $b['hoehe_y'] ), $b['laenge_x'] * $s, $b['hoehe_y'] * $s );
		$sz   = $cfg['maschine']['spannzone_unten_y'];
		if ( $sz > 0 ) {
			$o[] = sprintf( '<rect x="%g" y="%g" width="%g" height="%g" fill="#d55" fill-opacity="0.2"/>', $fx( 0 ), $fy( $sz ), $b['laenge_x'] * $s, $sz * $s );
			$o[] = sprintf( '<text x="%g" y="%g" fill="#a00">Spannzone</text>', $fx( 4 ), $fy( 4 ) );
		}
		$o[]  = sprintf( '<text x="%g" y="%g">0/0</text>', $fx( 0 ) - 18, $fy( 0 ) + 12 );
		foreach ( $erg['taschen'] as $t ) {
			list( $x0, $y0, $x1, $y1 ) = $t['_box'];
			$o[] = sprintf( '<rect x="%g" y="%g" width="%g" height="%g" rx="%g" fill="#b98" stroke="black"/>', $fx( $x0 ), $fy( $y1 ), ( $x1 - $x0 ) * $s, ( $y1 - $y0 ) * $s, $t['eckradius'] * $s );
		}
		foreach ( $erg['kanten'] as $k ) {
			$rk  = $cfg['werkzeuge'][ $k['werkzeug'] ]['radius'];
			$o[] = sprintf( '<rect x="%g" y="%g" width="%g" height="%g" fill="#86b" fill-opacity="0.5"/>', $fx( 0 ), $fy( $b['hoehe_y'] ), $b['laenge_x'] * $s, $rk * $s );
		}
		$pts = array();
		foreach ( $erg['programm']->bewegungen as $bw ) {
			if ( $bw[3] < 0 ) {
				$pts[] = sprintf( '%.2f,%.2f', $fx( $bw[1] ), $fy( $bw[2] ) );
			} elseif ( $pts ) {
				$o[] = '<polyline points="' . implode( ' ', $pts ) . '" fill="none" stroke="#04c" stroke-width="0.6"/>';
				$pts = array();
			}
		}
		if ( $pts ) {
			$o[] = '<polyline points="' . implode( ' ', $pts ) . '" fill="none" stroke="#04c" stroke-width="0.6"/>';
		}
		$o[] = '</svg>';
		return implode( "\n", $o );
	}
}
