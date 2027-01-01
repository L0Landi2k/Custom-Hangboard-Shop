<?php
/**
 * Richtet den Shop in WordPress Playground ein (wird vom Blueprint ausgeführt).
 * Gleiche Einrichtung wie lokal (setup/seed.php), nur ohne WP-CLI.
 */
require '/wordpress/wp-load.php';
require_once ABSPATH . 'wp-admin/includes/plugin.php';

// Hilfslauf: Seiten von WooCommerce anlegen, falls die Aktivierung das noch nicht erledigt hat.
if ( class_exists( 'WC_Install' ) && wc_get_page_id( 'shop' ) < 1 ) {
	WC_Install::create_pages();
}

update_option( 'permalink_structure', '/ratgeber/%postname%/' ); // Ratgeber-Artikel unter /ratgeber/…
update_option( 'category_base', 'thema' );
require '/wordpress/hb-setup/seed.php';

// Kein Einrichtungsassistent von WooCommerce beim ersten Öffnen des Backends.
update_option( 'woocommerce_onboarding_profile', array( 'skipped' => true ) );
delete_transient( '_wc_activation_redirect' );
// Neu aufbauen lassen beim nächsten Aufruf, dann mit den deutschen Produkt-Adressen von WooCommerce.
delete_option( 'rewrite_rules' );
echo "Playground: Shop bereit\n";
