<?php
/**
 * Title: Aus der Werkstatt
 * Slug: hangboard/werkstatt
 * Categories: hangboard
 * Description: Bild und Text über die Schreinerei, Link zu "Über uns".
 *
 * @package Hangboard
 */

$hb_img = get_template_directory_uri() . '/assets/img/';
?>
<!-- wp:group {"tagName":"section","align":"full","className":"hb-abschnitt hb-werkstatt","layout":{"type":"constrained","wideSize":"1280px"}} -->
<section class="wp-block-group alignfull hb-abschnitt hb-werkstatt"><!-- wp:columns {"align":"wide","className":"hb-werkstatt__raster"} -->
<div class="wp-block-columns alignwide hb-werkstatt__raster"><!-- wp:column {"className":"hb-werkstatt__text"} -->
<div class="wp-block-column hb-werkstatt__text"><!-- wp:paragraph {"className":"hb-eyebrow"} -->
<p class="hb-eyebrow">Aus der Werkstatt</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Schreinerhandwerk trifft Fingerkraft</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Hinter jedem Brett steht ein Schreiner, der selbst klettert. Wir kennen Holz und wissen, wie sich eine Leiste nach dem zwanzigsten Hang anfühlen soll. Deshalb fräsen wir nicht von der Stange, sondern genau das Brett, das du gestaltet hast.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>Unsere CNC sorgt für Präzision, der Feinschliff passiert von Hand. Jede Konfiguration schauen wir uns vor dem Fräsen an.</p>
<!-- /wp:paragraph -->

<!-- wp:buttons {"className":"hb-knoepfe"} -->
<div class="wp-block-buttons hb-knoepfe"><!-- wp:button {"className":"is-style-outline"} -->
<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/ueber-uns/' ) ); ?>">Die Werkstatt kennenlernen</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:column -->

<!-- wp:column {"className":"hb-werkstatt__bildspalte"} -->
<div class="wp-block-column hb-werkstatt__bildspalte"><!-- wp:image {"className":"hb-werkstatt__bild"} -->
<figure class="wp-block-image hb-werkstatt__bild"><img src="<?php echo esc_url( $hb_img . 'detail-leiste.webp' ); ?>" width="1200" height="1000" loading="lazy" decoding="async" alt="Nahaufnahme einer gefrästen Leiste mit gerundeten Ecken"/><figcaption class="wp-element-caption">Platzhalterbild: hier kommt ein Foto aus der Werkstatt hin.</figcaption></figure>
<!-- /wp:image --></div>
<!-- /wp:column --></div>
<!-- /wp:columns --></section>
<!-- /wp:group -->
