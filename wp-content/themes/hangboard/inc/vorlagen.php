<?php
/**
 * Ausgabe-Helfer für Header und Footer.
 *
 * @package Hangboard
 */

defined( 'ABSPATH' ) || exit;

/** Kleine Strich-Icons (inline, keine Icon-Schrift). */
function hb_icon( $name ) {
	$p = array(
		'konto'   => '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
		'korb'    => '<path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
		'menue'   => '<path d="M4 7h16M4 12h16M4 17h16"/>',
		'zu'      => '<path d="M6 6l12 12M18 6 6 18"/>',
		'pfeil'   => '<path d="M5 12h14M13 6l6 6-6 6"/>',
		'insta'   => '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/>',
		'youtube' => '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.5 4.5 2.5-4.5 2.5z" fill="currentColor"/>',
	);
	return isset( $p[ $name ] ) ? '<svg class="hb-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' . $p[ $name ] . '</svg>' : '';
}

/** Logo oder Markenname (Website-Titel = Platzhalter, bis der Markenname steht). */
function hb_marke() {
	if ( has_custom_logo() ) {
		the_custom_logo();
		return;
	}
	printf(
		'<a class="hb-marke" href="%s" rel="home"><span class="hb-marke__zeichen" aria-hidden="true"><svg viewBox="0 0 40 40"><rect x="2" y="9" width="36" height="22" rx="3"/><rect x="7" y="14" width="11" height="5" rx="2"/><rect x="22" y="14" width="11" height="5" rx="2"/><rect x="11" y="22.5" width="18" height="4" rx="2"/></svg></span><span class="hb-marke__name">%s</span></a>',
		esc_url( home_url( '/' ) ),
		esc_html( get_bloginfo( 'name' ) )
	);
}

/** Menü ausgeben; ohne zugewiesenes Menü Seiten per Slug verlinken. */
function hb_menue( $ort, array $fallback, $klasse = '' ) {
	if ( has_nav_menu( $ort ) ) {
		wp_nav_menu(
			array(
				'theme_location' => $ort,
				'container'      => false,
				'menu_class'     => $klasse,
				'depth'          => 1,
				'fallback_cb'    => false,
			)
		);
		return;
	}
	echo '<ul class="' . esc_attr( $klasse ) . '">';
	foreach ( $fallback as $slug => $titel ) {
		$url = 0 === strpos( $slug, 'http' ) || 0 === strpos( $slug, '/' ) ? $slug : '';
		if ( ! $url ) {
			$seite = get_page_by_path( $slug );
			if ( ! $seite ) {
				continue;
			}
			$url = get_permalink( $seite );
		}
		printf( '<li><a href="%s">%s</a></li>', esc_url( $url ), esc_html( $titel ) );
	}
	echo '</ul>';
}

/** Link zum Konfigurator (Produktseite). */
function hb_konfigurator_url() {
	if ( class_exists( 'HBS' ) && HBS::produkt_id() ) {
		return get_permalink( HBS::produkt_id() );
	}
	return home_url( '/' );
}

/** Warenkorb-Link mit Anzahl. */
function hb_warenkorb_link() {
	if ( ! function_exists( 'WC' ) || ! WC()->cart ) {
		return;
	}
	$n = WC()->cart->get_cart_contents_count();
	printf(
		'<a class="hb-kopf__icon hb-korb" href="%s" aria-label="%s">%s<span class="hb-korb__zahl" data-anzahl="%d">%d</span></a>',
		esc_url( wc_get_cart_url() ),
		esc_attr( sprintf( 'Warenkorb, %d Artikel', $n ) ),
		hb_icon( 'korb' ), // phpcs:ignore WordPress.Security.EscapeOutput
		(int) $n,
		(int) $n
	);
}

/** Firmenangabe aus dem Shop-Plugin (oder leer). */
function hb_firma( $feld ) {
	if ( ! class_exists( 'HBS' ) ) {
		return '';
	}
	$e = HBS::einst();
	return isset( $e[ $feld ] ) && is_string( $e[ $feld ] ) ? $e[ $feld ] : '';
}
