<?php
/**
 * Beitragsliste (Ratgeber), Archive, Suche.
 *
 * @package Hangboard
 */

defined( 'ABSPATH' ) || exit;
get_header();
$titel = is_home() ? get_the_title( (int) get_option( 'page_for_posts' ) ) : ( is_search() ? sprintf( 'Suche: %s', get_search_query() ) : wp_strip_all_tags( get_the_archive_title() ) );
$lead  = is_home() ? get_post_field( 'post_excerpt', (int) get_option( 'page_for_posts' ) ) : wp_strip_all_tags( get_the_archive_description() );
?>
<section class="hb-seitenkopf">
	<div class="hb-breite">
		<p class="hb-eyebrow"><?php echo is_home() ? 'Wissen aus der Werkstatt' : ( is_category() ? 'Ratgeber' : 'Übersicht' ); ?></p>
		<h1><?php echo esc_html( $titel ? $titel : 'Ratgeber' ); ?></h1>
		<?php if ( $lead ) : ?><p class="hb-lead"><?php echo esc_html( $lead ); ?></p><?php endif; ?>
	</div>
</section>
<div class="hb-breite hb-abschnitt">
	<?php
	$hb_themen = get_categories( array( 'hide_empty' => true, 'exclude' => array( (int) get_option( 'default_category' ) ) ) );
	if ( ( is_home() || is_category() ) && count( $hb_themen ) > 1 ) :
		?>
		<nav class="hb-themen" aria-label="Themen">
			<a href="<?php echo esc_url( get_permalink( (int) get_option( 'page_for_posts' ) ) ); ?>"<?php echo is_home() ? ' aria-current="page"' : ''; ?>>Alle</a>
			<?php foreach ( $hb_themen as $hb_t ) : ?>
				<a href="<?php echo esc_url( get_category_link( $hb_t ) ); ?>"<?php echo is_category( $hb_t->term_id ) ? ' aria-current="page"' : ''; ?>><?php echo esc_html( $hb_t->name ); ?></a>
			<?php endforeach; ?>
		</nav>
	<?php endif; ?>
	<?php if ( have_posts() ) : ?>
		<div class="hb-karten">
			<?php
			while ( have_posts() ) :
				the_post();
				get_template_part( 'template-parts/karte' );
			endwhile;
			?>
		</div>
		<?php the_posts_pagination( array( 'mid_size' => 1, 'prev_text' => 'Zurück', 'next_text' => 'Weiter' ) ); ?>
	<?php else : ?>
		<p>Hier ist noch nichts. Schau bald wieder vorbei.</p>
	<?php endif; ?>
</div>
<?php
get_footer();
