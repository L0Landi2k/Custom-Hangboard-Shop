<?php
/**
 * Plugin Name:       Hangboard Shop
 * Description:       Hangboard-Konfigurator für WooCommerce: Konfigurator auf der Produktseite, serverseitige Preis- und Fräsregelprüfung, NC-HOPS-.hop-Export pro Bestellung, SEO-Grundlagen und Tracking mit Einwilligung.
 * Version:           1.1.0
 * Requires at least: 6.6
 * Requires PHP:      8.1
 * Requires Plugins:  woocommerce
 * Author:            Hangboard Manufaktur
 * Text Domain:       hangboard-shop
 * WC requires at least: 9.0
 *
 * @package HangboardShop
 */

defined( 'ABSPATH' ) || exit;

define( 'HBS_VERSION', '1.1.0' );
define( 'HBS_DATEI', __FILE__ );
define( 'HBS_PFAD', plugin_dir_path( __FILE__ ) );
define( 'HBS_URL', plugin_dir_url( __FILE__ ) );

require_once HBS_PFAD . 'includes/class-hbs-hops-generator.php';
require_once HBS_PFAD . 'includes/class-hbs-konfiguration.php';
require_once HBS_PFAD . 'includes/class-hbs.php';
require_once HBS_PFAD . 'includes/class-hbs-einstellungen.php';
require_once HBS_PFAD . 'includes/class-hbs-shop.php';
require_once HBS_PFAD . 'includes/class-hbs-fertigung.php';
require_once HBS_PFAD . 'includes/class-hbs-mails.php';
require_once HBS_PFAD . 'includes/class-hbs-shortcodes.php';
require_once HBS_PFAD . 'includes/class-hbs-seo.php';
require_once HBS_PFAD . 'includes/class-hbs-tracking.php';

// Kompatibilitaet mit HPOS (High-Performance Order Storage) und Warenkorb-/Kassen-Blöcken.
add_action(
	'before_woocommerce_init',
	function () {
		if ( class_exists( \Automattic\WooCommerce\Utilities\FeaturesUtil::class ) ) {
			\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( 'custom_order_tables', HBS_DATEI, true );
			\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( 'cart_checkout_blocks', HBS_DATEI, true );
		}
	}
);

add_action(
	'plugins_loaded',
	function () {
		HBS_Einstellungen::init();
		HBS_Shortcodes::init();
		HBS_Seo::init();
		HBS_Tracking::init();
		if ( class_exists( 'WooCommerce' ) ) {
			HBS_Shop::init();
			HBS_Fertigung::init();
			HBS_Mails::init();
		} else {
			add_action(
				'admin_notices',
				function () {
					echo '<div class="notice notice-error"><p><strong>Hangboard Shop</strong> braucht WooCommerce. Bitte WooCommerce installieren und aktivieren.</p></div>';
				}
			);
		}
	}
);
