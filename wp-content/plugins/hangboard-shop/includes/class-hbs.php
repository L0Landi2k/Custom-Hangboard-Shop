<?php
/**
 * Gemeinsame Helfer.
 *
 * @package HangboardShop
 */

defined( 'ABSPATH' ) || exit;

class HBS {

	const OPTION = 'hbs_einstellungen';

	/** Alle Einstellungen, mit Standardwerten aufgefuellt. */
	public static function einst() {
		$std = HBS_Konfiguration::standard_einstellungen();
		$opt = get_option( self::OPTION, array() );
		$e   = is_array( $opt ) ? array_merge( $std, $opt ) : $std;
		$e['preise'] = array_merge( $std['preise'], is_array( $e['preise'] ) ? $e['preise'] : array() );
		if ( empty( $e['materialien'] ) || ! is_array( $e['materialien'] ) ) {
			$e['materialien'] = $std['materialien'];
		}
		return $e;
	}

	/** Produkt-ID des Konfigurator-Produkts (Einstellung oder erstes markiertes Produkt). */
	public static function produkt_id() {
		$id = (int) self::einst()['produkt_id'];
		if ( $id && get_post_status( $id ) ) {
			return $id;
		}
		$ids = get_posts(
			array(
				'post_type'   => 'product',
				'post_status' => array( 'publish', 'private', 'draft' ),
				'meta_key'    => '_hbs_konfigurator',
				'meta_value'  => 'yes',
				'fields'      => 'ids',
				'numberposts' => 1,
			)
		);
		return $ids ? (int) $ids[0] : 0;
	}

	public static function ist_konfigurator_produkt( $produkt ) {
		$id = is_object( $produkt ) ? $produkt->get_id() : (int) $produkt;
		return $id && 'yes' === get_post_meta( $id, '_hbs_konfigurator', true );
	}

	/** Vorlagen (Startbretter) aus config/vorlagen.json. */
	public static function vorlagen() {
		static $v = null;
		if ( null === $v ) {
			$v = json_decode( file_get_contents( HBS_PFAD . 'config/vorlagen.json' ), true );
			$v = apply_filters( 'hbs_vorlagen', is_array( $v ) ? $v : array() );
		}
		return $v;
	}

	/** Teilen-Link zu einer Konfiguration. */
	public static function link_zu( array $zustand ) {
		$id = self::produkt_id();
		if ( ! $id ) {
			return '';
		}
		$k = array(
			'v'          => 1,
			'brett'      => $zustand['brett'],
			'griffkante' => (bool) $zustand['griffkante'],
			'kante'      => isset( $zustand['kante'] ) ? $zustand['kante'] : '',
			'fase_tiefe' => isset( $zustand['fase_tiefe'] ) ? $zustand['fase_tiefe'] : 15,
			'elemente'   => $zustand['elemente'],
		);
		$b64 = rtrim( strtr( base64_encode( wp_json_encode( $k ) ), '+/', '-_' ), '=' );
		return get_permalink( $id ) . '#k=' . $b64;
	}

	public static function ist_seo_plugin_aktiv() {
		return defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' ) || defined( 'THE_SEO_FRAMEWORK_VERSION' ) || defined( 'SEOPRESS_VERSION' ) || defined( 'AIOSEO_VERSION' );
	}
}
