<?php
/**
 * Seiten. Inhalte kommen aus dem Block-Editor; die Muster (patterns/) bringen eigene Abschnitte mit.
 * Seiten ohne eigenen Seitenkopf-Abschnitt bekommen automatisch einen.
 *
 * @package Hangboard
 */

defined( 'ABSPATH' ) || exit;
get_header();
while ( have_posts() ) :
	the_post();
	$inhalt     = get_the_content();
	$eigen_kopf = is_front_page() || false !== strpos( $inhalt, 'hb-seitenkopf' ) || false !== strpos( $inhalt, 'hangboard/seitenkopf' ) || ( function_exists( 'is_cart' ) && ( is_cart() || is_checkout() || is_account_page() ) );
	?>
	<article <?php post_class( 'hb-seite' ); ?>>
		<?php if ( ! $eigen_kopf ) : ?>
			<header class="hb-seitenkopf hb-seitenkopf--schlicht"><div class="hb-breite"><h1><?php the_title(); ?></h1></div></header>
		<?php endif; ?>
		<div class="hb-fliesstext<?php echo ( function_exists( 'is_cart' ) && ( is_cart() || is_checkout() || is_account_page() ) ) ? ' hb-fliesstext--shop' : ''; ?>">
			<?php the_content(); ?>
		</div>
	</article>
	<?php
endwhile;
get_footer();
