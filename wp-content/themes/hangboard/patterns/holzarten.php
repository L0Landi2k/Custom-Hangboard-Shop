<?php
/**
 * Title: Holzarten
 * Slug: hangboard/holzarten
 * Categories: hangboard
 * Description: Drei Holzarten mit Bild und Eigenschaften.
 *
 * @package Hangboard
 */

$hb_img = get_template_directory_uri() . '/assets/img/';
?>
<!-- wp:group {"tagName":"section","align":"full","className":"hb-abschnitt hb-holzarten","layout":{"type":"constrained","wideSize":"1280px"}} -->
<section class="wp-block-group alignfull hb-abschnitt hb-holzarten"><!-- wp:group {"align":"wide","className":"hb-abschnitt__kopf","layout":{"type":"default"}} -->
<div class="wp-block-group alignwide hb-abschnitt__kopf"><!-- wp:paragraph {"className":"hb-eyebrow"} -->
<p class="hb-eyebrow">Material</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Holz, das sich gut anfühlt</h2>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"hb-lead"} -->
<p class="hb-lead">Holz ist griffig, nimmt Feuchtigkeit auf und schont die Haut deutlich mehr als Kunstharz. Wir verarbeiten ausschließlich massive Laubhölzer.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:columns {"align":"wide","className":"hb-holz-raster"} -->
<div class="wp-block-columns alignwide hb-holz-raster"><!-- wp:column {"className":"hb-holzkarte"} -->
<div class="wp-block-column hb-holzkarte"><!-- wp:image {"className":"hb-holzkarte__bild"} -->
<figure class="wp-block-image hb-holzkarte__bild"><img src="<?php echo esc_url( $hb_img . 'holz-buche.webp' ); ?>" width="960" height="600" loading="lazy" decoding="async" alt="Oberfläche Buche"/></figure>
<!-- /wp:image -->

<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Buche</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Hart, feinporig, klassisch hell. Der bewährte Standard für Trainingsbretter: robust und angenehm griffig.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column {"className":"hb-holzkarte"} -->
<div class="wp-block-column hb-holzkarte"><!-- wp:image {"className":"hb-holzkarte__bild"} -->
<figure class="wp-block-image hb-holzkarte__bild"><img src="<?php echo esc_url( $hb_img . 'holz-esche.webp' ); ?>" width="960" height="600" loading="lazy" decoding="async" alt="Oberfläche Esche"/></figure>
<!-- /wp:image -->

<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Esche</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Zäh und elastisch, mit lebhafter Maserung. Etwas offenporiger, dadurch besonders griffig bei warmen Fingern.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column {"className":"hb-holzkarte"} -->
<div class="wp-block-column hb-holzkarte"><!-- wp:image {"className":"hb-holzkarte__bild"} -->
<figure class="wp-block-image hb-holzkarte__bild"><img src="<?php echo esc_url( $hb_img . 'holz-ahorn.webp' ); ?>" width="960" height="600" loading="lazy" decoding="async" alt="Oberfläche Ahorn"/></figure>
<!-- /wp:image -->

<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Ahorn</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Sehr hell und sehr glatt. Die edle Wahl für ein Brett, das auch im Wohnzimmer eine gute Figur macht.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column --></div>
<!-- /wp:columns --></section>
<!-- /wp:group -->
