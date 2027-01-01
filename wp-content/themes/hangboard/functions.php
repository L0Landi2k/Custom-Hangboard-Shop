<?php
/**
 * Theme "Hangboard Manufaktur".
 *
 * Aufbau:
 *   inc/setup.php        Theme-Unterstützung, Menüs, Customizer, Aufräumen im <head>
 *   inc/woocommerce.php  Shop-Darstellung
 *   inc/vorlagen.php     Kleine Ausgabe-Helfer (Logo, Menü-Fallbacks, Warenkorb-Zähler)
 *   patterns/*.php       Block-Muster (Startseite, Inhaltsseiten) – im Editor unter "Hangboard"
 *
 * @package Hangboard
 */

defined( 'ABSPATH' ) || exit;

define( 'HB_THEME_VERSION', '1.1.0' );

require get_template_directory() . '/inc/setup.php';
require get_template_directory() . '/inc/vorlagen.php';
if ( class_exists( 'WooCommerce' ) ) {
	require get_template_directory() . '/inc/woocommerce.php';
}
