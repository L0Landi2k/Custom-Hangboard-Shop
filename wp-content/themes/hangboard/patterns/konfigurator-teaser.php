<?php
/**
 * Title: Konfigurator vorstellen
 * Slug: hangboard/konfigurator-teaser
 * Categories: hangboard
 * Description: Bild der 3D-Ansicht mit Funktionsliste.
 *
 * @package Hangboard
 */

$hb_img  = get_template_directory_uri() . '/assets/img/';
$hb_konf = function_exists( 'hb_konfigurator_url' ) ? hb_konfigurator_url() : home_url( '/konfigurator/' );
?>
<!-- wp:group {"tagName":"section","align":"full","className":"hb-abschnitt hb-dunkel hb-teaser","layout":{"type":"constrained","wideSize":"1280px"}} -->
<section class="wp-block-group alignfull hb-abschnitt hb-dunkel hb-teaser"><!-- wp:columns {"align":"wide","className":"hb-teaser__raster"} -->
<div class="wp-block-columns alignwide hb-teaser__raster"><!-- wp:column {"className":"hb-teaser__bildspalte"} -->
<div class="wp-block-column hb-teaser__bildspalte"><!-- wp:image {"className":"hb-teaser__bild"} -->
<figure class="wp-block-image hb-teaser__bild"><img src="<?php echo esc_url( $hb_img . 'konfigurator.webp' ); ?>" width="1400" height="877" loading="lazy" decoding="async" alt="Der Hangboard-Konfigurator mit Zeichnung, Reglern und Preis"/></figure>
<!-- /wp:image --></div>
<!-- /wp:column -->

<!-- wp:column {"className":"hb-teaser__text"} -->
<div class="wp-block-column hb-teaser__text"><!-- wp:paragraph {"className":"hb-eyebrow"} -->
<p class="hb-eyebrow">Der Konfigurator</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Was du siehst, wird gefräst.</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Unser Konfigurator rechnet mit denselben Regeln wie unsere Fräsmaschine. Was grün ist, ist fertigungsreif, ohne Rückfragen und ohne Überraschungen.</p>
<!-- /wp:paragraph -->

<!-- wp:list {"className":"hb-haken"} -->
<ul class="wp-block-list hb-haken"><!-- wp:list-item -->
<li>Griffe per Drag &amp; Drop platzieren, Maße auf den Millimeter</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Live-3D-Ansicht in deiner Holzart</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Preis sofort sichtbar, ohne Anfrage</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Konfiguration als Link speichern und teilen</li>
<!-- /wp:list-item --></ul>
<!-- /wp:list -->

<!-- wp:buttons {"className":"hb-knoepfe"} -->
<div class="wp-block-buttons hb-knoepfe"><!-- wp:button {"className":"hb-button--hell"} -->
<div class="wp-block-button hb-button--hell"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( $hb_konf ); ?>">Jetzt ausprobieren</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:column --></div>
<!-- /wp:columns --></section>
<!-- /wp:group -->
