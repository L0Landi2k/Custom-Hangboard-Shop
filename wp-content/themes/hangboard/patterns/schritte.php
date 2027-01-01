<?php
/**
 * Title: So funktioniert's (3 Schritte)
 * Slug: hangboard/schritte
 * Categories: hangboard
 * Description: Ablauf vom Gestalten bis zur Lieferung.
 *
 * @package Hangboard
 */

$hb_konf = function_exists( 'hb_konfigurator_url' ) ? hb_konfigurator_url() : home_url( '/konfigurator/' );
?>
<!-- wp:group {"tagName":"section","align":"full","className":"hb-abschnitt hb-schritte","layout":{"type":"constrained","wideSize":"1280px"}} -->
<section class="wp-block-group alignfull hb-abschnitt hb-schritte"><!-- wp:group {"align":"wide","className":"hb-abschnitt__kopf","layout":{"type":"default"}} -->
<div class="wp-block-group alignwide hb-abschnitt__kopf"><!-- wp:paragraph {"className":"hb-eyebrow"} -->
<p class="hb-eyebrow">So funktioniert's</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">In drei Schritten zu deinem Brett</h2>
<!-- /wp:heading --></div>
<!-- /wp:group -->

<!-- wp:columns {"align":"wide","className":"hb-schritte__raster"} -->
<div class="wp-block-columns alignwide hb-schritte__raster"><!-- wp:column {"className":"hb-schritt"} -->
<div class="wp-block-column hb-schritt"><!-- wp:paragraph {"className":"hb-schritt__nr"} -->
<p class="hb-schritt__nr">01</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Gestalten</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Starte mit einer Vorlage oder einem leeren Brett. Zieh Leisten und Taschen an ihren Platz, stell Breite, Tiefe und Radius ein. Der Konfigurator prüft live, ob alles fräsbar ist.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column {"className":"hb-schritt"} -->
<div class="wp-block-column hb-schritt"><!-- wp:paragraph {"className":"hb-schritt__nr"} -->
<p class="hb-schritt__nr">02</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Fertigen</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Aus deiner Konfiguration entsteht direkt das Fräsprogramm. Wir prüfen es, fräsen dein Brett aus massivem Holz und schleifen und ölen es von Hand.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column {"className":"hb-schritt"} -->
<div class="wp-block-column hb-schritt"><!-- wp:paragraph {"className":"hb-schritt__nr"} -->
<p class="hb-schritt__nr">03</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Trainieren</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Dein Brett kommt gut verpackt zu dir, auf Wunsch mit dem passenden Befestigungs-Set für deine Wand oder zum portablen Aufhängen.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column --></div>
<!-- /wp:columns -->

<!-- wp:buttons {"align":"wide","className":"hb-knoepfe"} -->
<div class="wp-block-buttons alignwide hb-knoepfe"><!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( $hb_konf ); ?>">Konfigurator öffnen</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></section>
<!-- /wp:group -->
