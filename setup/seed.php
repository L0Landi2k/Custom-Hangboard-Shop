<?php
/**
 * Shop-Grundeinrichtung (läuft per "wp eval-file", idempotent).
 *
 * - WooCommerce: Deutschland, Euro, Bruttopreise 19 %, Versandzonen, Vorkasse
 * - Kategorien, Konfigurator-Produkt, Befestigungs-Sets (Platzhalterpreise)
 * - Seiten aus setup/content/*.html, Menüs, Startseite, Ratgeber-Artikel (setup/content/ratgeber/)
 * - Bilder aus setup/media in die Mediathek
 *
 * Seiten, die im Editor geändert wurden, werden NICHT überschrieben
 * (außer mit ./bin/setup.sh --inhalte-neu).
 *
 * @package HangboardShop
 */

defined( 'ABSPATH' ) || exit;

define( 'HB_SEED_DIR', __DIR__ );
define( 'HB_SEED_FORCE', '1' === getenv( 'HB_SEED_FORCE' ) );
$hb_dir   = HB_SEED_DIR;
$hb_live  = 'production' === wp_get_environment_type();

function hb_log( $t ) {
	if ( class_exists( 'WP_CLI' ) ) {
		WP_CLI::log( '  ' . $t );
	} else {
		echo '  ' . $t . "\n"; // phpcs:ignore WordPress.Security.EscapeOutput
	}
}

/* ---------------------------------------------------------------- Allgemein */
if ( in_array( get_option( 'blogname' ), array( '', 'WordPress', 'Mein Blog', 'My WordPress Website', 'Meine WordPress-Website' ), true ) ) {
	update_option( 'blogname', 'Hangboard Manufaktur' );
}
if ( in_array( get_option( 'blogdescription' ), array( '', 'Eine weitere WordPress-Website', 'Just another WordPress site' ), true ) ) {
	update_option( 'blogdescription', 'Individuelle Hangboards aus Massivholz – selbst gestaltet, in der Schreinerei CNC-gefräst.' );
}
update_option( 'timezone_string', 'Europe/Berlin' );
update_option( 'date_format', 'j. F Y' );
update_option( 'time_format', 'H:i' );
update_option( 'start_of_week', 1 );
update_option( 'default_comment_status', 'closed' );
update_option( 'default_ping_status', 'closed' );
update_option( 'blog_public', $hb_live ? 1 : 0 ); // Lokal: Suchmaschinen fernhalten.
update_option( 'uploads_use_yearmonth_folders', 1 );

/* ---------------------------------------------------------------- WooCommerce */
$wc = array(
	'woocommerce_default_country'                 => 'DE',
	'woocommerce_allowed_countries'               => 'specific',
	'woocommerce_specific_allowed_countries'      => array( 'DE', 'AT' ),
	'woocommerce_ship_to_countries'               => '',
	'woocommerce_currency'                        => 'EUR',
	'woocommerce_currency_pos'                    => 'right_space',
	'woocommerce_price_thousand_sep'              => '.',
	'woocommerce_price_decimal_sep'               => ',',
	'woocommerce_price_num_decimals'              => 2,
	'woocommerce_calc_taxes'                      => 'yes',
	'woocommerce_prices_include_tax'              => 'yes',
	'woocommerce_tax_based_on'                    => 'shipping',
	'woocommerce_tax_display_shop'                => 'incl',
	'woocommerce_tax_display_cart'                => 'incl',
	'woocommerce_tax_total_display'               => 'itemized',
	'woocommerce_weight_unit'                     => 'kg',
	'woocommerce_dimension_unit'                  => 'cm',
	'woocommerce_enable_guest_checkout'           => 'yes',
	'woocommerce_enable_checkout_login_reminder'  => 'yes',
	'woocommerce_enable_signup_and_login_from_checkout' => 'yes',
	'woocommerce_registration_generate_password'  => 'yes',
	'woocommerce_enable_reviews'                  => 'no',
	'woocommerce_manage_stock'                    => 'no',
	'woocommerce_cart_redirect_after_add'         => 'no',
	'woocommerce_enable_ajax_add_to_cart'         => 'yes',
	'woocommerce_show_marketplace_suggestions'    => 'no',
	'woocommerce_allow_tracking'                  => 'no',
	'woocommerce_task_list_hidden'                => 'yes',
	'woocommerce_extended_task_list_hidden'       => 'yes',
	'woocommerce_email_from_name'                 => get_option( 'blogname' ),
	'woocommerce_email_base_color'                => '#16140f',
	'woocommerce_email_background_color'          => '#f6f2ea',
	'woocommerce_email_body_background_color'     => '#fffdf8',
	'woocommerce_email_text_color'                => '#16140f',
	'woocommerce_coming_soon'                     => $hb_live ? 'yes' : 'no', // Live erst nach Freigabe öffnen.
	'woocommerce_store_pages_only'                => 'no',
);
foreach ( $wc as $k => $v ) {
	update_option( $k, $v );
}
update_option( 'woocommerce_onboarding_profile', array( 'skipped' => true ) );
$perma                     = (array) get_option( 'woocommerce_permalinks', array() );
$perma['product_base']     = 'produkt';
$perma['category_base']    = 'kategorie';
$perma['tag_base']         = 'schlagwort';
update_option( 'woocommerce_permalinks', $perma );

// Deutsche Endpunkte (nur ersetzen, solange noch die englischen Standardwerte drinstehen).
$hb_endpunkte = array(
	'woocommerce_checkout_pay_endpoint'               => array( 'order-pay', 'bezahlen' ),
	'woocommerce_checkout_order_received_endpoint'    => array( 'order-received', 'bestellung-erhalten' ),
	'woocommerce_myaccount_orders_endpoint'           => array( 'orders', 'bestellungen' ),
	'woocommerce_myaccount_view_order_endpoint'       => array( 'view-order', 'bestellung' ),
	'woocommerce_myaccount_downloads_endpoint'        => array( 'downloads', 'downloads' ),
	'woocommerce_myaccount_edit_account_endpoint'     => array( 'edit-account', 'konto-bearbeiten' ),
	'woocommerce_myaccount_edit_address_endpoint'     => array( 'edit-address', 'adressen' ),
	'woocommerce_myaccount_payment_methods_endpoint'  => array( 'payment-methods', 'zahlungsarten' ),
	'woocommerce_myaccount_lost_password_endpoint'    => array( 'lost-password', 'passwort-vergessen' ),
	'woocommerce_logout_endpoint'                     => array( 'customer-logout', 'abmelden' ),
);
foreach ( $hb_endpunkte as $opt => $werte ) {
	$aktuell = get_option( $opt, $werte[0] );
	if ( '' === $aktuell || $werte[0] === $aktuell ) {
		update_option( $opt, $werte[1] );
	}
}
hb_log( 'WooCommerce: Deutschland, EUR, Bruttopreise' );

// Fehlende Shop-Seiten anlegen (Warenkorb, Kasse, Mein Konto, Shop).
if ( class_exists( 'WC_Install' ) ) {
	WC_Install::create_pages();
}
// Deutsche Adressen und Titel für die Shop-Seiten (falls WooCommerce sie englisch angelegt hat).
foreach ( array( 'cart' => array( 'warenkorb', 'Warenkorb' ), 'checkout' => array( 'kasse', 'Kasse' ), 'myaccount' => array( 'mein-konto', 'Mein Konto' ), 'shop' => array( 'shop', 'Shop' ) ) as $wc_seite => $de ) {
	$pid = wc_get_page_id( $wc_seite );
	if ( $pid > 0 && get_post_field( 'post_name', $pid ) !== $de[0] ) {
		wp_update_post( array( 'ID' => $pid, 'post_name' => $de[0], 'post_title' => $de[1] ) );
		hb_log( "Shop-Seite: /{$de[0]}/" );
	}
}
foreach ( array( 'refund_returns', 'privacy-policy' ) as $alt ) {
	$seite = get_page_by_path( $alt );
	if ( $seite && 'publish' !== $seite->post_status ) {
		wp_delete_post( $seite->ID, true );
	}
}

// Steuersatz 19 % (bis zur OSS-Lieferschwelle gilt deutsche USt. auch für AT).
global $wpdb;
$hat_satz = (int) $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}woocommerce_tax_rates WHERE tax_rate_class = ''" );
if ( ! $hat_satz && class_exists( 'WC_Tax' ) ) {
	WC_Tax::_insert_tax_rate(
		array(
			'tax_rate_country'  => '',
			'tax_rate_state'    => '',
			'tax_rate'          => '19.0000',
			'tax_rate_name'     => 'MwSt.',
			'tax_rate_priority' => 1,
			'tax_rate_compound' => 0,
			'tax_rate_shipping' => 1,
			'tax_rate_order'    => 0,
			'tax_rate_class'    => '',
		)
	);
	hb_log( 'Steuersatz 19 % angelegt' );
}

// Versandzonen (Platzhalter-Preise).
if ( class_exists( 'WC_Shipping_Zones' ) ) {
	$zonen = array(
		// Versandkosten werden in WooCommerce netto eingetragen: 5,7983 + 19 % = 6,90 € brutto.
		'Deutschland' => array( 'DE', '5.7983', '150' ),
		'Österreich'  => array( 'AT', '12.5210', '' ),
	);
	$vorhanden = wp_list_pluck( WC_Shipping_Zones::get_zones(), 'zone_name' );
	foreach ( $zonen as $name => $z ) {
		if ( in_array( $name, $vorhanden, true ) ) {
			continue;
		}
		$zone = new WC_Shipping_Zone();
		$zone->set_zone_name( $name );
		$zone->add_location( $z[0], 'country' );
		$zone->save();
		$id = $zone->add_shipping_method( 'flat_rate' );
		update_option( 'woocommerce_flat_rate_' . $id . '_settings', array( 'title' => 'Versand (DHL Paket)', 'tax_status' => 'taxable', 'cost' => $z[1] ) );
		if ( $z[2] ) {
			$fid = $zone->add_shipping_method( 'free_shipping' );
			update_option( 'woocommerce_free_shipping_' . $fid . '_settings', array( 'title' => 'Kostenloser Versand', 'requires' => 'min_amount', 'min_amount' => $z[2], 'ignore_discounts' => 'no' ) );
		}
		hb_log( "Versandzone $name" );
	}
}

// Vorkasse aktiv (Bankdaten sind Platzhalter), Nachnahme/Scheck aus.
$bacs            = get_option( 'woocommerce_bacs_settings', array() );
$bacs['enabled'] = 'yes';
$bacs['title']   = $bacs['title'] ?? 'Vorkasse (Überweisung)';
if ( empty( $bacs['description'] ) || false !== strpos( (string) $bacs['description'], 'Make your payment' ) ) {
	$bacs['description'] = 'Du überweist nach der Bestellung. Wir starten die Fertigung, sobald das Geld da ist. Bitte die Bestellnummer als Verwendungszweck angeben.';
}
update_option( 'woocommerce_bacs_settings', $bacs );
if ( ! get_option( 'woocommerce_bacs_accounts' ) ) {
	update_option( 'woocommerce_bacs_accounts', array( array( 'account_name' => 'PLATZHALTER Kontoinhaber', 'account_number' => '', 'bank_name' => 'PLATZHALTER Bank', 'sort_code' => '', 'iban' => 'DE00 0000 0000 0000 0000 00', 'bic' => 'PLATZHALTER' ) ) );
}
foreach ( array( 'cod', 'cheque' ) as $g ) {
	$s            = get_option( "woocommerce_{$g}_settings", array() );
	$s['enabled'] = 'no';
	update_option( "woocommerce_{$g}_settings", $s );
}

/* ---------------------------------------------------------------- Medien */
function hb_medium( $datei, $alt ) {
	$pfad = HB_SEED_DIR . '/media/' . $datei;
	if ( ! file_exists( $pfad ) ) {
		return 0;
	}
	$ex = get_posts( array( 'post_type' => 'attachment', 'meta_key' => '_hb_seed_datei', 'meta_value' => $datei, 'fields' => 'ids', 'numberposts' => 1, 'post_status' => 'any' ) );
	if ( $ex ) {
		return (int) $ex[0];
	}
	require_once ABSPATH . 'wp-admin/includes/image.php';
	require_once ABSPATH . 'wp-admin/includes/file.php';
	require_once ABSPATH . 'wp-admin/includes/media.php';
	$tmp = wp_tempnam( $datei );
	copy( $pfad, $tmp );
	$id = media_handle_sideload( array( 'name' => $datei, 'tmp_name' => $tmp ), 0, $alt );
	if ( is_wp_error( $id ) ) {
		hb_log( 'Bild ' . $datei . ': ' . $id->get_error_message() );
		return 0;
	}
	update_post_meta( $id, '_hb_seed_datei', $datei );
	update_post_meta( $id, '_wp_attachment_image_alt', $alt );
	return (int) $id;
}

/* ---------------------------------------------------------------- Kategorien & Produkte */
function hb_kategorie( $name, $slug, $text ) {
	$t = get_term_by( 'slug', $slug, 'product_cat' );
	if ( $t ) {
		return (int) $t->term_id;
	}
	$r = wp_insert_term( $name, 'product_cat', array( 'slug' => $slug, 'description' => $text ) );
	return is_wp_error( $r ) ? 0 : (int) $r['term_id'];
}
$kat_boards = hb_kategorie( 'Hangboards', 'hangboards', 'Individuelle Hangboards aus Massivholz, im Konfigurator gestaltet und CNC-gefräst.' );
$kat_befest = hb_kategorie( 'Befestigung', 'befestigung', 'Sets für die Wandmontage, für Holzbalken und zum portablen Aufhängen.' );
$unkat      = get_term_by( 'slug', 'uncategorized', 'product_cat' );
if ( $unkat ) {
	wp_update_term( $unkat->term_id, 'product_cat', array( 'name' => 'Sonstiges', 'slug' => 'sonstiges' ) );
}

function hb_produkt( $slug, array $d ) {
	$id = wc_get_product_id_by_sku( $d['sku'] );
	$p  = $id ? wc_get_product( $id ) : new WC_Product_Simple();
	if ( $id && ! HB_SEED_FORCE ) {
		// Bestehende Produkte nicht überschreiben (Preise/Texte pflegt Andreas im Backend), nur fehlende Bilder ergänzen.
		// Ein altes Seed-Bild, das es im Setup nicht mehr gibt, wird durch das neue ersetzt.
		$alt_datei = $p->get_image_id() ? get_post_meta( $p->get_image_id(), '_hb_seed_datei', true ) : '';
		$veraltet  = $alt_datei && ! file_exists( HB_SEED_DIR . '/media/' . $alt_datei );
		if ( ( ! $p->get_image_id() || $veraltet ) && ! empty( $d['bild'] ) ) {
			$p->set_image_id( $d['bild'] );
			if ( ! empty( $d['galerie'] ) ) {
				$p->set_gallery_image_ids( array_filter( $d['galerie'] ) );
			}
			$p->save();
		}
		return $p;
	}
	$p->set_name( $d['name'] );
	$p->set_slug( $slug );
	$p->set_sku( $d['sku'] );
	$p->set_status( 'publish' );
	$p->set_catalog_visibility( 'visible' );
	$p->set_regular_price( $d['preis'] );
	$p->set_short_description( $d['kurz'] );
	$p->set_description( $d['lang'] );
	$p->set_category_ids( $d['kat'] );
	$p->set_menu_order( $d['reihenfolge'] ?? 0 );
	$p->set_tax_status( 'taxable' );
	if ( isset( $d['gewicht'] ) ) {
		$p->set_weight( $d['gewicht'] );
	}
	if ( ! empty( $d['bild'] ) ) {
		$p->set_image_id( $d['bild'] );
	}
	if ( ! empty( $d['galerie'] ) ) {
		$p->set_gallery_image_ids( array_filter( $d['galerie'] ) );
	}
	$p->save();
	hb_log( 'Produkt: ' . $d['name'] );
	return $p;
}

$bild_hero    = hb_medium( 'hangboard-studio.webp', 'Hangboard aus Buche mit gefrästen Leisten und Taschen' );
$bild_tuer    = hb_medium( 'hangboard-tuer.webp', 'Hangboard auf Montageplatte über dem Türrahmen' );
$bild_kompakt = hb_medium( 'hangboard-kompakt.webp', 'Hangboard Kompakt 450 aus Esche' );
$bild_pro     = hb_medium( 'hangboard-pro.webp', 'Hangboard Pro 650 aus Ahorn' );
$bild_detail  = hb_medium( 'hangboard-detail.webp', 'Nahaufnahme gefräste Leiste' );

// Kleinster möglicher Preis als "ab"-Preis (Preisangabe muss erreichbar sein).
$einst    = HBS::einst();
$mats     = HBS_Konfiguration::materialien( $einst );
$min_satz = min( wp_list_pluck( $mats, 'm3' ) );
$min_mat  = '';
foreach ( $mats as $m ) {
	if ( (float) $m['m3'] === (float) $min_satz ) {
		$min_mat = $m['name'];
		break;
	}
}
$cfg       = HBS_Konfiguration::werkzeug_cfg( $einst );
$g         = $cfg['grenzen'];
$ab_preis  = HBS_Konfiguration::preis(
	array(
		'brett'      => array( 'laenge_x' => $g['brett_x_min'], 'hoehe_y' => $g['brett_y_min'], 'dicke_z' => $g['brett_z_min'], 'material' => $min_mat ),
		'griffkante' => false,
		'elemente'   => array( array( 'tiefe' => 1 ) ),
	),
	$einst
);

$lang_konfig = file_get_contents( $hb_dir . '/content/produkt-konfigurator.html' );
$konfig      = hb_produkt(
	'hangboard-konfigurator',
	array(
		'sku'         => 'HB-KONFIG',
		'name'        => 'Dein Hangboard',
		'preis'       => (string) $ab_preis,
		'kurz'        => 'Individuelles Hangboard aus Massivholz: Leisten, Taschen und Griffkante frei gestalten, CNC-gefräst, von Hand geschliffen und geölt.',
		'lang'        => $lang_konfig,
		'kat'         => array( $kat_boards ),
		'reihenfolge' => 0,
		'gewicht'     => '2.5',
		'bild'        => $bild_hero,
		'galerie'     => array( $bild_tuer, $bild_kompakt, $bild_pro, $bild_detail ),
	)
);
update_post_meta( $konfig->get_id(), '_hbs_konfigurator', 'yes' );
$einst['produkt_id'] = $konfig->get_id();
update_option( HBS::OPTION, $einst );

$sets = array(
	array( 'wandmontage-set-beton', 'HB-SET-WAND', 'Wandmontage-Set Beton & Vollziegel', '19.90', 'set-wand.webp', 'Schrauben, Unterlegscheiben und zugelassene Dübel eines Markenherstellers für Beton und Vollziegel. Mit Bohrschablone und Anleitung.', 1 ),
	array( 'montage-set-holzbalken', 'HB-SET-BALKEN', 'Montage-Set Holzbalken', '14.90', 'set-balken.webp', 'Holzbauschrauben mit Unterlegscheiben für die Montage an Balken, Sparren oder massiven Holzwänden. Mit Anleitung.', 2 ),
	array( 'montageplatte-multiplex', 'HB-SET-PLATTE', 'Montageplatte Multiplex', '59.00', 'set-platte.webp', 'Breite Platte aus Birke-Multiplex, auf der dein Hangboard sitzt. Verteilt die Last auf mehr Befestigungspunkte, z. B. für Lochziegel oder zwischen zwei Balken.', 3 ),
	array( 'portables-set', 'HB-SET-PORTABEL', 'Portables Set mit Bandschlingen', '39.90', 'set-portabel.webp', 'Zwei Bandschlingen, Ösen und Montagematerial, um dein Brett ohne Bohren an Klimmzugstange, Balken oder Baum zu hängen. Mieterfreundlich.', 4 ),
);
foreach ( $sets as $s ) {
	$bild = hb_medium( $s[4], $s[2] );
	hb_produkt(
		$s[0],
		array(
			'sku'         => $s[1],
			'name'        => $s[2],
			'preis'       => $s[3],
			'kurz'        => $s[5],
			'lang'        => '<!-- wp:paragraph --><p>' . esc_html( $s[5] ) . '</p><!-- /wp:paragraph --><!-- wp:paragraph {"className":"hb-rechtlich-platzhalter"} --><p class="hb-rechtlich-platzhalter">Platzhalter: Inhalt, Dübeltyp und Zulassung nach Rücksprache mit dem Hersteller (fischer/Würth) eintragen. Preis ist ein Platzhalter.</p><!-- /wp:paragraph -->',
			'kat'         => array( $kat_befest ),
			'reihenfolge' => $s[6],
			'gewicht'     => '0.5',
			'bild'        => $bild,
		)
	);
}

/* ---------------------------------------------------------------- Seiten */
function hb_seite( $slug, $titel, $datei, $eltern = 0, $auszug = '' ) {
	$hb_force = HB_SEED_FORCE;
	$inhalt   = file_exists( HB_SEED_DIR . '/content/' . $datei ) ? file_get_contents( HB_SEED_DIR . '/content/' . $datei ) : '';
	$inhalt = str_replace( array( '{{HOME}}', '{{KONFIGURATOR}}' ), array( untrailingslashit( home_url() ), get_permalink( HBS::produkt_id() ) ), $inhalt );
	$hash   = md5( $inhalt );
	$seite  = get_page_by_path( $slug );
	if ( $seite ) {
		$alt_hash   = get_post_meta( $seite->ID, '_hb_seed_hash', true );
		$geaendert  = $alt_hash && md5( $seite->post_content ) !== get_post_meta( $seite->ID, '_hb_seed_inhalt_hash', true );
		if ( $alt_hash === $hash || ( $geaendert && ! $hb_force ) || ( ! $alt_hash && ! $hb_force && '' !== trim( $seite->post_content ) && ! in_array( $slug, array( 'shop', 'warenkorb', 'kasse', 'mein-konto' ), true ) ) ) {
			if ( $geaendert && $alt_hash !== $hash ) {
				hb_log( "Seite $slug im Editor geändert – nicht überschrieben (--inhalte-neu erzwingt)." );
			}
			return $seite->ID;
		}
		wp_update_post( array( 'ID' => $seite->ID, 'post_content' => $inhalt, 'post_title' => $titel, 'post_excerpt' => $auszug ) );
		$id = $seite->ID;
		hb_log( "Seite aktualisiert: $titel" );
	} else {
		$id = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_name' => $slug, 'post_title' => $titel, 'post_content' => $inhalt, 'post_parent' => $eltern, 'post_excerpt' => $auszug ) );
		hb_log( "Seite angelegt: $titel" );
	}
	update_post_meta( $id, '_hb_seed_hash', $hash );
	update_post_meta( $id, '_hb_seed_inhalt_hash', md5( get_post_field( 'post_content', $id ) ) );
	return $id;
}
add_post_type_support( 'page', 'excerpt' );

$start = hb_seite( 'startseite', 'Startseite', 'startseite.html' );
update_post_meta( $start, '_hbs_seo_titel', 'Individuelle Hangboards aus Holz – selbst gestalten | ' . get_option( 'blogname' ) );
update_post_meta( $start, '_hbs_seo_beschreibung', 'Gestalte dein Hangboard im Konfigurator: Leisten, Taschen und Griffkante auf den Millimeter. Aus Massivholz, CNC-gefräst und von Hand geölt.' );
$seiten = array(
	array( 'vorlagen', 'Vorlagen', 'vorlagen.html', 'Erprobte Hangboard-Layouts vom Einsteiger- bis zum Profibrett: komplett fräsbar und im Konfigurator frei anpassbar.' ),
	array( 'befestigung', 'Befestigung & Montage', 'befestigung.html', 'So hängst du dein Hangboard sicher auf: Wand-Check für deine Wand, Sets für Beton, Holzbalken, Montageplatte oder portabel.' ),
	array( 'ueber-uns', 'Über uns', 'ueber-uns.html', 'Eine Schreinerei, die selbst klettert: wie deine Hangboards entstehen.' ),
	array( 'faq', 'Häufige Fragen', 'faq.html', 'Antworten zu Holz, Griffen, Montage, Fertigung, Versand und Bezahlung.' ),
	array( 'kontakt', 'Kontakt', 'kontakt.html', '' ),
	array( 'versand-und-zahlung', 'Versand & Zahlung', 'versand-und-zahlung.html', '' ),
	array( 'impressum', 'Impressum', 'impressum.html', '' ),
	array( 'datenschutz', 'Datenschutzerklärung', 'datenschutz.html', '' ),
	array( 'agb', 'AGB', 'agb.html', '' ),
	array( 'widerruf', 'Widerrufsbelehrung', 'widerruf.html', '' ),
	array( 'barrierefreiheit', 'Erklärung zur Barrierefreiheit', 'barrierefreiheit.html', '' ),
);
$ids = array( 'startseite' => $start );
foreach ( $seiten as $s ) {
	$ids[ $s[0] ] = hb_seite( $s[0], $s[1], $s[2], 0, $s[3] );
}
$ratgeber = get_page_by_path( 'ratgeber' );
$ids['ratgeber'] = $ratgeber ? $ratgeber->ID : wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_name' => 'ratgeber', 'post_title' => 'Ratgeber', 'post_excerpt' => 'Wissen rund um Fingerkraft, Hangboard-Training, Montage und Holzpflege.' ) );

update_option( 'show_on_front', 'page' );
update_option( 'page_on_front', $ids['startseite'] );
update_option( 'page_for_posts', $ids['ratgeber'] );
update_option( 'wp_page_for_privacy_policy', $ids['datenschutz'] );
update_option( 'woocommerce_terms_page_id', $ids['agb'] );
foreach ( array( 'impressum', 'datenschutz', 'agb', 'widerruf', 'barrierefreiheit', 'kontakt' ) as $s ) {
	update_post_meta( $ids[ $s ], '_hbs_noindex', in_array( $s, array( 'impressum', 'datenschutz', 'agb', 'widerruf', 'barrierefreiheit' ), true ) ? '1' : '' );
}

/* ---------------------------------------------------------------- Ratgeber */
// Artikel entstehen aus tools/ratgeber/*.md (python3 tools/ratgeber/build.py).
// Im Editor geänderte Artikel werden nicht überschrieben (außer mit --inhalte-neu).
$hb_artikel = json_decode( (string) file_get_contents( $hb_dir . '/content/ratgeber/artikel.json' ), true );
$hb_artikel = is_array( $hb_artikel ) ? $hb_artikel : array();
$hb_kats    = array(
	'Training'   => array( 'training', 'Fingerkraft, Hangboard-Training, Trainingspläne und Regeneration.' ),
	'Montage'    => array( 'montage', 'Wand erkennen, bohren, dübeln: allgemeine Ratgeber zur Hangboard-Montage.' ),
	'Holzpflege' => array( 'holzpflege', 'Reinigen, schleifen, ölen: So bleibt dein Holz-Hangboard griffig.' ),
);
$hb_kat_ids = array();
foreach ( $hb_kats as $name => $k ) {
	$term = get_term_by( 'slug', $k[0], 'category' );
	if ( ! $term ) {
		$r    = wp_insert_term( $name, 'category', array( 'slug' => $k[0], 'description' => $k[1] ) );
		$term = is_wp_error( $r ) ? null : get_term( $r['term_id'], 'category' );
	}
	if ( $term ) {
		$hb_kat_ids[ $name ] = (int) $term->term_id;
	}
}
$unkat = get_term_by( 'slug', 'uncategorized', 'category' );
if ( $unkat && ! $unkat->count ) {
	wp_update_term( $unkat->term_id, 'category', array( 'name' => 'Allgemein', 'slug' => 'allgemein' ) );
}

// Alte Entwürfe aus der ersten Version (Inhalt steckt jetzt in den neuen Artikeln).
foreach ( array( 'hangboard-richtig-montieren', 'welche-leistentiefe' ) as $alt ) {
	$p = get_page_by_path( $alt, OBJECT, 'post' );
	if ( $p && 'draft' === $p->post_status ) {
		wp_trash_post( $p->ID );
	}
}

// Durchgang 1: Beiträge anlegen (für die Verlinkung untereinander brauchen alle eine Adresse).
$hb_artikel_ids = array();
foreach ( $hb_artikel as $a ) {
	$p = get_page_by_path( $a['slug'], OBJECT, 'post' );
	if ( ! $p ) {
		$id = wp_insert_post(
			array(
				'post_type'    => 'post',
				'post_status'  => 'publish',
				'post_name'    => $a['slug'],
				'post_title'   => $a['titel'],
				'post_excerpt' => $a['auszug'],
				'post_date'    => $a['datum'] . ' 09:00:00',
				'post_content' => '',
			)
		);
		update_post_meta( $id, '_hb_seed_neu', '1' );
		$p = get_post( $id );
	}
	$hb_artikel_ids[ $a['slug'] ] = (int) $p->ID;
}

// Durchgang 2: Inhalt, Bilder, Kategorie, SEO.
foreach ( $hb_artikel as $a ) {
	$id     = $hb_artikel_ids[ $a['slug'] ];
	$post   = get_post( $id );
	$roh    = (string) file_get_contents( $hb_dir . '/content/ratgeber/' . $a['datei'] );
	$neu    = get_post_meta( $id, '_hb_seed_neu', true );
	$alt_h  = get_post_meta( $id, '_hb_seed_inhalt_hash', true );
	$editor = $alt_h && md5( $post->post_content ) !== $alt_h;
	if ( ! $neu && ( $editor || ! $alt_h ) && ! HB_SEED_FORCE ) {
		continue; // Im Editor gepflegt oder von Hand angelegt: nicht anfassen.
	}
	// Bilder: fehlt eine Datei, fällt der Bildblock weg (Artikel funktioniert trotzdem).
	$inhalt = preg_replace_callback(
		'/<!-- wp:image [^>]*-->\s*<figure[^>]*><img src="\{\{bild:([^}]+)\}\}"[^>]*\/>.*?<\/figure>\s*<!-- \/wp:image -->/s',
		function ( $m ) {
			$bid = hb_medium( $m[1], '' );
			if ( ! $bid ) {
				return '';
			}
			$url = wp_get_attachment_image_url( $bid, 'large' );
			$out = str_replace( '{{bild:' . $m[1] . '}}', esc_url( $url ), $m[0] );
			$out = preg_replace( '/<!-- wp:image \{/', '<!-- wp:image {"id":' . $bid . ',', $out, 1 );
			return str_replace( '<img src=', '<img class="wp-image-' . $bid . '" src=', $out );
		},
		$roh
	);
	$inhalt = preg_replace_callback(
		'/\{\{artikel:([a-z0-9-]+)\}\}/',
		function ( $m ) use ( $hb_artikel_ids ) {
			return isset( $hb_artikel_ids[ $m[1] ] ) ? get_permalink( $hb_artikel_ids[ $m[1] ] ) : home_url( '/' );
		},
		$inhalt
	);
	$inhalt = str_replace(
		array( '{{HOME}}/konfigurator/', '{{HOME}}' ),
		array( get_permalink( HBS::produkt_id() ), untrailingslashit( home_url() ) ),
		$inhalt
	);
	wp_update_post(
		array(
			'ID'           => $id,
			'post_title'   => $a['titel'],
			'post_excerpt' => $a['auszug'],
			'post_content' => wp_slash( $inhalt ),
			'post_status'  => 'publish',
		)
	);
	update_post_meta( $id, '_hb_seed_inhalt_hash', md5( get_post_field( 'post_content', $id ) ) );
	delete_post_meta( $id, '_hb_seed_neu' );
	update_post_meta( $id, '_hbs_seo_titel', $a['seo_titel'] );
	update_post_meta( $id, '_hbs_seo_beschreibung', $a['auszug'] );
	update_post_meta( $id, '_hb_lesezeit', (int) $a['lesezeit'] );
	if ( isset( $hb_kat_ids[ $a['kategorie'] ] ) ) {
		wp_set_post_categories( $id, array( $hb_kat_ids[ $a['kategorie'] ] ) );
	}
	$bid = hb_medium( $a['bild'], $a['bild_alt'] );
	if ( $bid ) {
		set_post_thumbnail( $id, $bid );
	}
	hb_log( 'Ratgeber: ' . $a['titel'] );
}
$hallo = get_page_by_path( 'hallo-welt', OBJECT, 'post' );
if ( ! $hallo ) {
	$hallo = get_page_by_path( 'hello-world', OBJECT, 'post' );
}
if ( $hallo ) {
	wp_delete_post( $hallo->ID, true );
}
$beispiel = get_page_by_path( 'beispiel-seite' ) ?: get_page_by_path( 'sample-page' );
if ( $beispiel ) {
	wp_delete_post( $beispiel->ID, true );
}

/* ---------------------------------------------------------------- Menüs */
function hb_menue_anlegen( $name, $ort, array $eintraege ) {
	$menue = wp_get_nav_menu_object( $name );
	if ( $menue ) {
		$id = $menue->term_id;
	} else {
		$id = wp_create_nav_menu( $name );
		foreach ( $eintraege as $i => $e ) {
			$args = array( 'menu-item-title' => $e[0], 'menu-item-status' => 'publish', 'menu-item-position' => $i + 1 );
			if ( is_int( $e[1] ) ) {
				$args += array( 'menu-item-object-id' => $e[1], 'menu-item-object' => get_post_type( $e[1] ), 'menu-item-type' => 'post_type' );
			} else {
				$args += array( 'menu-item-url' => $e[1], 'menu-item-type' => 'custom' );
			}
			wp_update_nav_menu_item( $id, 0, $args );
		}
		hb_log( "Menü: $name" );
	}
	$orte         = get_theme_mod( 'nav_menu_locations', array() );
	$orte[ $ort ] = $id;
	set_theme_mod( 'nav_menu_locations', $orte );
}
$k = $konfig->get_id();
hb_menue_anlegen( 'Hauptmenü', 'haupt', array( array( 'Konfigurator', $k ), array( 'Vorlagen', $ids['vorlagen'] ), array( 'Befestigung', $ids['befestigung'] ), array( 'Werkstatt', $ids['ueber-uns'] ), array( 'FAQ', $ids['faq'] ), array( 'Ratgeber', $ids['ratgeber'] ) ) );
hb_menue_anlegen( 'Footer Shop', 'footer_shop', array( array( 'Konfigurator', $k ), array( 'Vorlagen', $ids['vorlagen'] ), array( 'Befestigungs-Sets', $ids['befestigung'] ), array( 'Alle Produkte', (int) wc_get_page_id( 'shop' ) ) ) );
hb_menue_anlegen( 'Footer Info', 'footer_info', array( array( 'Werkstatt & Über uns', $ids['ueber-uns'] ), array( 'Häufige Fragen', $ids['faq'] ), array( 'Ratgeber', $ids['ratgeber'] ), array( 'Kontakt', $ids['kontakt'] ), array( 'Versand & Zahlung', $ids['versand-und-zahlung'] ) ) );
hb_menue_anlegen( 'Footer Rechtliches', 'footer_recht', array( array( 'Impressum', $ids['impressum'] ), array( 'Datenschutz', $ids['datenschutz'] ), array( 'AGB', $ids['agb'] ), array( 'Widerrufsbelehrung', $ids['widerruf'] ), array( 'Barrierefreiheit', $ids['barrierefreiheit'] ) ) );

hb_log( 'Fertig: Shop eingerichtet. Startseite: ' . home_url( '/' ) . ' · Konfigurator: ' . get_permalink( $k ) );
