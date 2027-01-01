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
	$hb_kat      = hb_beitrag_kategorie();
	$hb_blog_url = get_permalink( (int) get_option( 'page_for_posts' ) );
	$hb_neu      = get_the_modified_date( 'Y-m-d' ) > get_the_date( 'Y-m-d' );
	?>
	<article <?php post_class( 'hb-seite hb-beitrag' ); ?>>
		<header class="hb-seitenkopf">
			<div class="hb-breite hb-breite--schmal">
				<nav class="hb-eyebrow hb-beitrag__krumen" aria-label="Brotkrumen">
					<a href="<?php echo esc_url( $hb_blog_url ); ?>">Ratgeber</a>
					<?php if ( $hb_kat ) : ?> · <a href="<?php echo esc_url( get_category_link( $hb_kat ) ); ?>"><?php echo esc_html( $hb_kat->name ); ?></a><?php endif; ?>
				</nav>
				<h1><?php the_title(); ?></h1>
				<?php if ( has_excerpt() ) : ?><p class="hb-lead"><?php echo esc_html( get_the_excerpt() ); ?></p><?php endif; ?>
				<p class="hb-beitrag__meta">
					<span><?php echo esc_html( hb_lesezeit() ); ?> Min. Lesezeit</span>
					<span><?php echo $hb_neu ? 'Aktualisiert am ' . esc_html( get_the_modified_date() ) : '<time datetime="' . esc_attr( get_the_date( 'c' ) ) . '">' . esc_html( get_the_date() ) . '</time>'; ?></span>
					<span>Aus der Werkstatt</span>
				</p>
			</div>
		</header>
		<?php if ( has_post_thumbnail() ) : ?>
			<figure class="hb-beitrag__bild hb-breite"><?php the_post_thumbnail( 'large', array( 'fetchpriority' => 'high', 'loading' => 'eager' ) ); ?></figure>
		<?php endif; ?>
		<div class="hb-fliesstext"><?php the_content(); ?></div>
		<aside class="hb-breite hb-breite--schmal hb-beitrag__cta">
			<p class="hb-eyebrow">Dein Brett, deine Griffe</p>
			<p class="hb-beitrag__cta-text">Gestalte jetzt dein eigenes Hangboard: jede Leiste dort, wo du sie brauchst. Handgemacht aus Massivholz.</p>
			<a class="hb-button" href="<?php echo esc_url( hb_konfigurator_url() ); ?>">Zum Konfigurator</a>
		</aside>
		<?php
		$hb_weitere = get_posts(
			array(
				'post_type'      => 'post',
				'posts_per_page' => 3,
				'post__not_in'   => array( get_the_ID() ),
				'category__in'   => $hb_kat ? array( $hb_kat->term_id ) : array(),
				'orderby'        => 'date',
			)
		);
		if ( count( $hb_weitere ) < 3 ) {
			$hb_weitere = array_merge(
				$hb_weitere,
				get_posts(
					array(
						'post_type'      => 'post',
						'posts_per_page' => 3 - count( $hb_weitere ),
						'post__not_in'   => array_merge( array( get_the_ID() ), wp_list_pluck( $hb_weitere, 'ID' ) ),
					)
				)
			);
		}
		if ( $hb_weitere ) :
			?>
			<section class="hb-breite hb-beitrag__weitere" aria-labelledby="hb-weitere">
				<h2 id="hb-weitere" class="hb-beitrag__weitere-titel">Weiterlesen</h2>
				<div class="hb-karten">
					<?php
					global $post;
					foreach ( $hb_weitere as $post ) { // phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited
						setup_postdata( $post );
						get_template_part( 'template-parts/karte' );
					}
					wp_reset_postdata();
					?>
				</div>
			</section>
		<?php endif; ?>
	</article>
	<?php
endwhile;
get_footer();
