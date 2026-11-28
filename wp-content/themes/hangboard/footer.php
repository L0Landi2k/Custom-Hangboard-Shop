<?php
/**
 * Fußbereich.
 *
 * @package Hangboard
 */

defined( 'ABSPATH' ) || exit;
$insta = hb_firma( 'instagram' );
$yt    = hb_firma( 'youtube' );
?>
</main>
<footer class="hb-fuss">
	<div class="hb-fuss__innen">
		<div class="hb-fuss__marke">
			<?php hb_marke(); ?>
			<p><?php echo esc_html( get_theme_mod( 'hb_footer_text', 'Individuelle Hangboards aus Massivholz. Von dir gestaltet, in unserer Werkstatt CNC-gefräst, von Hand geschliffen und geölt.' ) ); ?></p>
			<?php if ( $insta || $yt ) : ?>
				<p class="hb-fuss__social">
					<?php if ( $insta ) : ?><a href="<?php echo esc_url( $insta ); ?>" aria-label="Instagram" rel="noopener"><?php echo hb_icon( 'insta' ); // phpcs:ignore ?></a><?php endif; ?>
					<?php if ( $yt ) : ?><a href="<?php echo esc_url( $yt ); ?>" aria-label="YouTube" rel="noopener"><?php echo hb_icon( 'youtube' ); // phpcs:ignore ?></a><?php endif; ?>
				</p>
			<?php endif; ?>
		</div>
		<nav class="hb-fuss__spalte" aria-label="Shop">
			<h2>Shop</h2>
			<?php hb_menue( 'footer_shop', array( hb_konfigurator_url() => 'Konfigurator', 'vorlagen' => 'Vorlagen', 'befestigung' => 'Befestigungs-Sets', 'shop' => 'Alle Produkte' ), 'hb-fuss__liste' ); ?>
		</nav>
		<nav class="hb-fuss__spalte" aria-label="Info">
			<h2>Info</h2>
			<?php hb_menue( 'footer_info', array( 'ueber-uns' => 'Werkstatt & Über uns', 'faq' => 'Häufige Fragen', 'ratgeber' => 'Ratgeber', 'kontakt' => 'Kontakt', 'versand-und-zahlung' => 'Versand & Zahlung' ), 'hb-fuss__liste' ); ?>
		</nav>
		<nav class="hb-fuss__spalte" aria-label="Rechtliches">
			<h2>Rechtliches</h2>
			<?php hb_menue( 'footer_recht', array( 'impressum' => 'Impressum', 'datenschutz' => 'Datenschutz', 'agb' => 'AGB', 'widerruf' => 'Widerrufsbelehrung', 'barrierefreiheit' => 'Barrierefreiheit' ), 'hb-fuss__liste' ); ?>
		</nav>
	</div>
	<div class="hb-fuss__unten">
		<p>© <?php echo esc_html( wp_date( 'Y' ) ); ?> <?php bloginfo( 'name' ); ?> · Alle Preise inkl. MwSt.</p>
		<p class="hb-fuss__zahlung" aria-label="Zahlarten">PayPal · Kreditkarte · Apple Pay · Google Pay · Vorkasse</p>
	</div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
