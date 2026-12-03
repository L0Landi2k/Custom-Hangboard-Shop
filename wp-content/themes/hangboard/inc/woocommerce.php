<?php
/**
 * WooCommerce-Darstellung.
 *
 * @package Hangboard
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'after_setup_theme',
	function () {
		add_theme_support(
			'woocommerce',
			array(
				'thumbnail_image_width' => 640,
				'single_image_width'    => 960,
				'product_grid'          => array( 'default_columns' => 3, 'default_rows' => 4, 'min_columns' => 2, 'max_columns' => 4 ),
			)
		);
		add_theme_support( 'wc-product-gallery-zoom' );
		add_theme_support( 'wc-product-gallery-lightbox' );
		add_theme_support( 'wc-product-gallery-slider' );
	}
);

/* Produktbilder in Listen im Format 4:3 (wie die Karten), damit breite Bretter nicht abgeschnitten werden. */
add_filter(
	'woocommerce_get_image_size_thumbnail',
	function () {
		return array( 'width' => 640, 'height' => 480, 'crop' => 1 );
	}
);

/* Keine Seitenleiste. */
remove_action( 'woocommerce_sidebar', 'woocommerce_get_sidebar', 10 );

/* Brotkrumen schlicht. */
add_filter(
	'woocommerce_breadcrumb_defaults',
	function ( $a ) {
		$a['delimiter']   = '<span class="hb-krumen__trenner" aria-hidden="true">/</span>';
		$a['wrap_before'] = '<nav class="woocommerce-breadcrumb hb-krumen" aria-label="Brotkrumen">';
		$a['home']        = 'Start';
		return $a;
	}
);

add_filter( 'loop_shop_columns', fn() => 3 );
add_filter(
	'woocommerce_output_related_products_args',
	function ( $a ) {
		$a['posts_per_page'] = 3;
		$a['columns']        = 3;
		return $a;
	}
);

/* Warenkorb-Zähler im Kopf aktualisieren, wenn klassische Buttons per AJAX hinzufügen. */
add_filter(
	'woocommerce_add_to_cart_fragments',
	function ( $f ) {
		ob_start();
		hb_warenkorb_link();
		$f['a.hb-korb'] = ob_get_clean();
		return $f;
	}
);

