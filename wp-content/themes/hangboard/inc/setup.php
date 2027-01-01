<?php
/**
 * Grundeinrichtung.
 *
 * @package Hangboard
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'after_setup_theme',
	function () {
		load_theme_textdomain( 'hangboard', get_template_directory() . '/languages' );
		add_theme_support( 'title-tag' );
		add_theme_support( 'post-thumbnails' );
		add_theme_support( 'responsive-embeds' );
		add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script', 'navigation-widgets' ) );
		add_theme_support( 'custom-logo', array( 'height' => 80, 'width' => 260, 'flex-height' => true, 'flex-width' => true ) );
		add_theme_support( 'editor-styles' );
		add_editor_style( 'assets/css/theme.css' );
		remove_theme_support( 'core-block-patterns' );
		add_image_size( 'hb-karte', 800, 600, true );
		register_nav_menus(
			array(
				'haupt'        => 'Hauptmenü',
				'footer_shop'  => 'Footer: Shop',
				'footer_info'  => 'Footer: Info',
				'footer_recht' => 'Footer: Rechtliches',
			)
		);
	}
);

/* Block-Muster-Kategorie. Die Muster selbst liegen in /patterns und werden automatisch registriert. */
add_action(
	'init',
	function () {
		register_block_pattern_category( 'hangboard', array( 'label' => 'Hangboard' ) );
	}
);

/* Styles & Skripte. */
add_action(
	'wp_enqueue_scripts',
	function () {
		$uri = get_template_directory_uri();
		wp_enqueue_style( 'hangboard', $uri . '/assets/css/theme.css', array(), HB_THEME_VERSION );
		wp_enqueue_script( 'hangboard', $uri . '/assets/js/theme.js', array(), HB_THEME_VERSION, array( 'strategy' => 'defer', 'in_footer' => true ) );
		// Kommentare gibt es nicht (weniger Verwaltungsaufwand, kein Spam).
		wp_dequeue_script( 'comment-reply' );
	}
);

/* Wichtigste Schrift vorladen (Überschriften), damit der erste Eindruck ohne Springen lädt. */
add_action(
	'wp_head',
	function () {
		printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( get_template_directory_uri() . '/assets/fonts/fraunces-wght.woff2' ) );
		printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( get_template_directory_uri() . '/assets/fonts/inter-wght.woff2' ) );
		echo '<meta name="theme-color" content="#16140f">' . "\n";
	},
	1
);

/* Aufräumen: Emojis, Generator-Tag, RSD, oEmbed-Discovery – spart Anfragen. */
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );
remove_action( 'admin_print_scripts', 'print_emoji_detection_script' );
remove_action( 'admin_print_styles', 'print_emoji_styles' );
remove_action( 'wp_head', 'wp_generator' );
remove_action( 'wp_head', 'rsd_link' );
remove_action( 'wp_head', 'wlwmanifest_link' );
remove_action( 'wp_head', 'wp_shortlink_wp_head' );
add_filter( 'the_generator', '__return_empty_string' );

/* Kommentare komplett aus: keine Moderation, kein Spam. */
add_filter( 'comments_open', '__return_false', 20 );
add_filter( 'pings_open', '__return_false', 20 );
add_filter( 'comments_array', '__return_empty_array', 10 );
add_action(
	'admin_menu',
	function () {
		remove_menu_page( 'edit-comments.php' );
	}
);
add_action(
	'init',
	function () {
		remove_post_type_support( 'post', 'comments' );
		remove_post_type_support( 'page', 'comments' );
	},
	100
);

/* Customizer: Hinweisleiste oben + Text im Footer. */
add_action(
	'customize_register',
	function ( $wpc ) {
		$wpc->add_section( 'hb_theme', array( 'title' => 'Hangboard-Theme', 'priority' => 30 ) );
		$wpc->add_setting( 'hb_hinweis', array( 'default' => 'Gefertigt in unserer Schreinerei · Versandkostenfrei ab 150 €', 'sanitize_callback' => 'sanitize_text_field', 'transport' => 'refresh' ) );
		$wpc->add_control( 'hb_hinweis', array( 'label' => 'Hinweisleiste ganz oben (leer = aus)', 'section' => 'hb_theme', 'type' => 'text' ) );
		$wpc->add_setting( 'hb_footer_text', array( 'default' => 'Individuelle Hangboards aus Massivholz. Von dir gestaltet, in unserer Werkstatt CNC-gefräst, von Hand geschliffen und geölt.', 'sanitize_callback' => 'sanitize_textarea_field' ) );
		$wpc->add_control( 'hb_footer_text', array( 'label' => 'Text im Footer', 'section' => 'hb_theme', 'type' => 'textarea' ) );
	}
);

/* Standard-Bild für Social Media (Open Graph), falls eine Seite kein Beitragsbild hat. */
add_filter(
	'hbs_og_bild',
	function ( $url ) {
		return $url ? $url : get_template_directory_uri() . '/assets/img/og-standard.jpg';
	}
);

/* Auszugslänge für Ratgeber-Karten. */
add_filter( 'excerpt_length', fn() => 26 );
add_filter( 'excerpt_more', fn() => ' …' );

/* Ratgeber: Lesezeit in Minuten (beim Einrichten gespeichert, sonst aus dem Text geschätzt). */
function hb_lesezeit( $id = 0 ) {
	$id = $id ? $id : get_the_ID();
	$m  = (int) get_post_meta( $id, '_hb_lesezeit', true );
	if ( ! $m ) {
		$woerter = count( preg_split( '/\s+/u', trim( wp_strip_all_tags( get_post_field( 'post_content', $id ) ) ), -1, PREG_SPLIT_NO_EMPTY ) );
		$m       = max( 1, (int) round( $woerter / 200 ) );
	}
	return $m;
}

/* Ratgeber: erste Kategorie eines Beitrags (ohne "Allgemein"). */
function hb_beitrag_kategorie( $id = 0 ) {
	foreach ( get_the_category( $id ? $id : get_the_ID() ) as $k ) {
		if ( ! in_array( $k->slug, array( 'allgemein', 'uncategorized' ), true ) ) {
			return $k;
		}
	}
	return null;
}
