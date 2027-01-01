<?php
/**
 * Title: Startseite – Hero
 * Slug: hangboard/hero
 * Categories: hangboard
 * Description: Großer Einstieg mit Bild, Überschrift und zwei Knöpfen.
 *
 * @package Hangboard
 */

$hb_img  = get_template_directory_uri() . '/assets/img/';
$hb_konf = function_exists( 'hb_konfigurator_url' ) ? hb_konfigurator_url() : home_url( '/konfigurator/' );
?>
<!-- wp:group {"tagName":"section","align":"full","className":"hb-hero","layout":{"type":"default"}} -->
<section class="wp-block-group alignfull hb-hero"><!-- wp:group {"className":"hb-hero__innen","layout":{"type":"default"}} -->
<div class="wp-block-group hb-hero__innen"><!-- wp:group {"className":"hb-hero__text","layout":{"type":"default"}} -->
<div class="wp-block-group hb-hero__text"><!-- wp:paragraph {"className":"hb-eyebrow"} -->
<p class="hb-eyebrow">Hangboards aus der Schreinerei</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":1,"className":"hb-hero__titel"} -->
<h1 class="wp-block-heading hb-hero__titel">Dein Hangboard. <em>Millimetergenau</em> nach deinen Fingern.</h1>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"hb-lead"} -->
<p class="hb-lead">Leisten, Taschen, Griffkante: Du gestaltest jedes Detail selbst. Wir fräsen dein Brett aus massivem Holz auf unserer CNC, schleifen es von Hand und ölen es. Jedes Brett ein Einzelstück.</p>
<!-- /wp:paragraph -->

<!-- wp:buttons {"className":"hb-knoepfe"} -->
<div class="wp-block-buttons hb-knoepfe"><!-- wp:button {"className":"hb-button--hell"} -->
<div class="wp-block-button hb-button--hell"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( $hb_konf ); ?>">Jetzt gestalten</a></div>
<!-- /wp:button -->

<!-- wp:button {"className":"is-style-outline hb-button--rand-hell"} -->
<div class="wp-block-button is-style-outline hb-button--rand-hell"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/vorlagen/' ) ); ?>">Vorlagen ansehen</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons -->

<!-- wp:list {"className":"hb-hero__fakten"} -->
<ul class="wp-block-list hb-hero__fakten"><!-- wp:list-item -->
<li>Massivholz: Buche, Esche, Ahorn</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Jede Konfiguration von Hand geprüft</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Gefertigt in 7–10 Werktagen</li>
<!-- /wp:list-item --></ul>
<!-- /wp:list --></div>
<!-- /wp:group -->

<!-- wp:image {"className":"hb-hero__bild"} -->
<figure class="wp-block-image hb-hero__bild"><img src="<?php echo esc_url( $hb_img . 'hero-tuer.webp' ); ?>" width="1500" height="1000" fetchpriority="high" alt="Kletterer hängt an einem Holz-Hangboard über dem Türrahmen im Flur"/></figure>
<!-- /wp:image --></div>
<!-- /wp:group --></section>
<!-- /wp:group -->
