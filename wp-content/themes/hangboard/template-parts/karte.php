<?php
/**
 * Karte für Beitragslisten.
 *
 * @package Hangboard
 */

defined( 'ABSPATH' ) || exit;
$hb_kat = hb_beitrag_kategorie();
?>
<article <?php post_class( 'hb-karte' ); ?>>
	<a class="hb-karte__bild" href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true">
		<?php
		if ( has_post_thumbnail() ) {
			the_post_thumbnail( 'hb-karte', array( 'loading' => 'lazy' ) );
		} else {
			echo '<span class="hb-karte__platzhalter"></span>';
		}
		?>
	</a>
	<div class="hb-karte__inhalt">
		<p class="hb-karte__meta"><?php echo $hb_kat ? esc_html( $hb_kat->name ) . ' · ' : ''; ?><?php echo esc_html( hb_lesezeit() ); ?> Min. Lesezeit</p>
		<h2 class="hb-karte__titel"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
		<p><?php echo esc_html( get_the_excerpt() ); ?></p>
	</div>
</article>
