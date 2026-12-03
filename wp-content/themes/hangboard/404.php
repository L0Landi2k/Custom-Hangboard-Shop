<?php
/**
 * Nicht gefunden.
 *
 * @package Hangboard
 */

defined( 'ABSPATH' ) || exit;
get_header();
?>
<section class="hb-seitenkopf hb-404">
	<div class="hb-breite hb-breite--schmal">
		<p class="hb-eyebrow">Fehler 404</p>
		<h1>Hier ist kein Griff.</h1>
		<p class="hb-lead">Die Seite gibt es nicht (mehr). Vielleicht findest du über die Startseite oder den Konfigurator, was du suchst.</p>
		<p class="hb-knoepfe"><a class="hb-button" href="<?php echo esc_url( hb_konfigurator_url() ); ?>">Zum Konfigurator</a> <a class="hb-button hb-button--rand" href="<?php echo esc_url( home_url( '/' ) ); ?>">Zur Startseite</a></p>
	</div>
</section>
<?php
get_footer();
