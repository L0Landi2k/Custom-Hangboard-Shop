<?php
/**
 * Kopfbereich.
 *
 * @package Hangboard
 */

defined( 'ABSPATH' ) || exit;
$hinweis = get_theme_mod( 'hb_hinweis', 'Gefertigt in unserer Schreinerei · Versandkostenfrei ab 150 €' );
$haupt   = array(
	'/konfigurator/'  => 'Konfigurator',
	'vorlagen'        => 'Vorlagen',
	'befestigung'     => 'Befestigung',
	'ueber-uns'       => 'Werkstatt',
	'faq'             => 'FAQ',
	'ratgeber'        => 'Ratgeber',
);
$haupt   = array( hb_konfigurator_url() => 'Konfigurator' ) + array_slice( $haupt, 1, null, true );
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="hb-skip" href="#inhalt">Zum Inhalt springen</a>
<?php if ( $hinweis ) : ?>
	<aside class="hb-hinweis" aria-label="Hinweis"><p><?php echo esc_html( $hinweis ); ?></p></aside>
<?php endif; ?>
<header class="hb-kopf" data-kopf>
	<div class="hb-kopf__innen">
		<?php hb_marke(); ?>
		<nav class="hb-nav" aria-label="Hauptmenü" id="hb-nav" data-nav>
			<?php hb_menue( 'haupt', $haupt, 'hb-nav__liste' ); ?>
			<a class="hb-button hb-nav__cta" href="<?php echo esc_url( hb_konfigurator_url() ); ?>">Jetzt gestalten</a>
		</nav>
		<div class="hb-kopf__aktionen">
			<?php if ( function_exists( 'wc_get_page_permalink' ) ) : ?>
				<a class="hb-kopf__icon hb-kopf__konto" href="<?php echo esc_url( wc_get_page_permalink( 'myaccount' ) ); ?>" aria-label="Mein Konto"><?php echo hb_icon( 'konto' ); // phpcs:ignore ?></a>
			<?php endif; ?>
			<?php hb_warenkorb_link(); ?>
			<a class="hb-button hb-button--klein hb-kopf__cta" href="<?php echo esc_url( hb_konfigurator_url() ); ?>">Jetzt gestalten</a>
			<button class="hb-kopf__icon hb-kopf__menue" type="button" aria-controls="hb-nav" aria-expanded="false" data-menue-knopf>
				<span class="hb-auf"><?php echo hb_icon( 'menue' ); // phpcs:ignore ?></span><span class="hb-zu"><?php echo hb_icon( 'zu' ); // phpcs:ignore ?></span><span class="screen-reader-text">Menü</span>
			</button>
		</div>
	</div>
</header>
<main id="inhalt" class="hb-inhalt">
