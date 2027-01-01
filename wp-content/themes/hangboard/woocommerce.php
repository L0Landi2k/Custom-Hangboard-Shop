<?php
/**
 * Hülle für WooCommerce-Seiten (Shop, Kategorien, Produkte).
 *
 * @package Hangboard
 */

defined( 'ABSPATH' ) || exit;
get_header();
$konfig = is_product() && class_exists( 'HBS' ) && HBS::ist_konfigurator_produkt( get_queried_object_id() );
?>
<div class="hb-shop <?php echo $konfig ? 'hb-shop--konfigurator' : 'hb-breite'; ?>">
	<?php
	if ( ! is_product() ) {
		woocommerce_breadcrumb();
	}
	woocommerce_content();
	?>
</div>
<?php
get_footer();
