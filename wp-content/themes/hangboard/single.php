<?php
/**
 * Einzelner Ratgeber-Beitrag.
 *
 * @package Hangboard
 */

defined( 'ABSPATH' ) || exit;
get_header();
while ( have_posts() ) :
	the_post();
	?>
	<article <?php post_class( 'hb-seite hb-beitrag' ); ?>>
		<header class="hb-seitenkopf">
			<div class="hb-breite hb-breite--schmal">
				<p class="hb-eyebrow"><a href="<?php echo esc_url( get_permalink( (int) get_option( 'page_for_posts' ) ) ); ?>">Ratgeber</a> · <?php echo esc_html( get_the_date() ); ?></p>
				<h1><?php the_title(); ?></h1>
				<?php if ( has_excerpt() ) : ?><p class="hb-lead"><?php echo esc_html( get_the_excerpt() ); ?></p><?php endif; ?>
			</div>
		</header>
		<?php if ( has_post_thumbnail() ) : ?>
			<figure class="hb-beitrag__bild hb-breite"><?php the_post_thumbnail( 'large' ); ?></figure>
		<?php endif; ?>
		<div class="hb-fliesstext"><?php the_content(); ?></div>
		<aside class="hb-breite hb-breite--schmal hb-beitrag__cta">
			<p class="hb-eyebrow">Dein Brett, deine Griffe</p>
			<p class="hb-beitrag__cta-text">Gestalte jetzt dein eigenes Hangboard: jede Leiste dort, wo du sie brauchst.</p>
			<a class="hb-button" href="<?php echo esc_url( hb_konfigurator_url() ); ?>">Zum Konfigurator</a>
		</aside>
	</article>
	<?php
endwhile;
get_footer();
