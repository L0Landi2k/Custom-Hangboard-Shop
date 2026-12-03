<?php
/**
 * Title: Abschluss-Aufruf
 * Slug: hangboard/cta
 * Categories: hangboard
 * Description: Großer Aufruf zum Konfigurator.
 *
 * @package Hangboard
 */

$hb_konf = function_exists( 'hb_konfigurator_url' ) ? hb_konfigurator_url() : home_url( '/konfigurator/' );
?>
<!-- wp:group {"tagName":"section","align":"full","className":"hb-abschnitt hb-dunkel hb-cta","layout":{"type":"constrained"}} -->
<section class="wp-block-group alignfull hb-abschnitt hb-dunkel hb-cta"><!-- wp:heading {"className":"hb-cta__titel"} -->
<h2 class="wp-block-heading hb-cta__titel">Bereit für dein eigenes Brett?</h2>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"hb-lead"} -->
<p class="hb-lead">In fünf Minuten gestaltet. In unserer Werkstatt gefertigt. Jahrelang trainiert.</p>
<!-- /wp:paragraph -->

<!-- wp:buttons {"className":"hb-knoepfe"} -->
<div class="wp-block-buttons hb-knoepfe"><!-- wp:button {"className":"hb-button--hell"} -->
<div class="wp-block-button hb-button--hell"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( $hb_konf ); ?>">Jetzt gestalten</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></section>
<!-- /wp:group -->
