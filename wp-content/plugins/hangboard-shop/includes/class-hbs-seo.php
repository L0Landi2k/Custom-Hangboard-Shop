<?php
/**
 * SEO-Grundlagen ohne Zusatz-Plugin:
 * - Eingabefelder "SEO-Titel", "Meta-Beschreibung", "noindex" an Seiten, Beiträgen, Produkten
 * - Meta-Description, Open Graph, Twitter Card
 * - JSON-LD: Organization + WebSite (Startseite), FAQPage (Seiten mit Aufklapp-Blöcken in .hb-faq),
 *   BlogPosting + BreadcrumbList (Ratgeber-Artikel)
 * - Marke im WooCommerce-Produkt-Schema, Sitemap ohne Autorenseiten
 *
 * Schaltet sich ab, sobald Yoast, Rank Math, SEOPress, AIOSEO oder The SEO Framework aktiv ist.
 *
 * @package HangboardShop
 */

defined( 'ABSPATH' ) || exit;

class HBS_Seo {

	const TYPEN = array( 'page', 'post', 'product' );

	public static function init() {
		add_filter( 'woocommerce_structured_data_product', array( __CLASS__, 'produkt_schema' ), 10, 2 );
		add_filter( 'wp_sitemaps_add_provider', array( __CLASS__, 'sitemap_ohne_autoren' ), 10, 2 );
		add_action( 'init', array( __CLASS__, 'spaet_init' ), 20 );
		add_action( 'init', array( __CLASS__, 'ratgeber_seiten' ) );
	}

	/**
	 * Blätter-Seiten der Ratgeber-Übersicht (/ratgeber/page/2/), weil die Artikel selbst
	 * unter /ratgeber/<name>/ liegen und WordPress "page" sonst als Artikelnamen liest.
	 */
	public static function ratgeber_seiten() {
		$seite = (int) get_option( 'page_for_posts' );
		$slug  = $seite ? get_post_field( 'post_name', $seite ) : '';
		if ( $slug && 0 === strpos( (string) get_option( 'permalink_structure' ), '/' . $slug . '/' ) ) {
			add_rewrite_rule( '^' . preg_quote( $slug, '#' ) . '/page/([0-9]+)/?$', 'index.php?pagename=' . $slug . '&paged=$matches[1]', 'top' );
		}
	}

	public static function spaet_init() {
		if ( HBS::ist_seo_plugin_aktiv() ) {
			return;
		}
		add_action( 'add_meta_boxes', array( __CLASS__, 'box_anmelden' ) );
		add_action( 'save_post', array( __CLASS__, 'box_speichern' ), 10, 2 );
		add_filter( 'pre_get_document_title', array( __CLASS__, 'titel' ), 20 );
		add_filter( 'document_title_separator', fn() => '·' );
		add_filter( 'wp_robots', array( __CLASS__, 'robots' ) );
		add_action( 'wp_head', array( __CLASS__, 'kopf' ), 2 );
	}

	public static function sitemap_ohne_autoren( $provider, $name ) {
		return 'users' === $name ? false : $provider;
	}

	public static function produkt_schema( $daten, $produkt ) {
		$daten['brand'] = array(
			'@type' => 'Brand',
			'name'  => get_bloginfo( 'name' ),
		);
		if ( HBS::ist_konfigurator_produkt( $produkt ) ) {
			$daten['material'] = implode( ', ', wp_list_pluck( HBS::einst()['materialien'], 'name' ) );
		}
		return $daten;
	}

	/* ------------------------------------------------------------ Eingabefelder */

	public static function box_anmelden() {
		add_meta_box( 'hbs-seo', 'SEO (Google-Vorschau)', array( __CLASS__, 'box' ), self::TYPEN, 'normal', 'low' );
	}

	public static function box( $post ) {
		wp_nonce_field( 'hbs_seo', '_hbs_seo' );
		$t = get_post_meta( $post->ID, '_hbs_seo_titel', true );
		$d = get_post_meta( $post->ID, '_hbs_seo_beschreibung', true );
		$n = get_post_meta( $post->ID, '_hbs_noindex', true );
		?>
		<p><label for="hbs-seo-titel"><strong>SEO-Titel</strong> (leer = Seitentitel · Markenname, ideal 50–60 Zeichen)</label>
		<input type="text" id="hbs-seo-titel" name="hbs_seo_titel" value="<?php echo esc_attr( $t ); ?>" class="widefat" maxlength="70"></p>
		<p><label for="hbs-seo-beschreibung"><strong>Meta-Beschreibung</strong> (leer = Auszug, ideal 140–160 Zeichen)</label>
		<textarea id="hbs-seo-beschreibung" name="hbs_seo_beschreibung" class="widefat" rows="3" maxlength="200"><?php echo esc_textarea( $d ); ?></textarea></p>
		<p><label><input type="checkbox" name="hbs_noindex" value="1" <?php checked( $n, '1' ); ?>> Nicht in Google anzeigen (noindex)</label></p>
		<?php
	}

	public static function box_speichern( $post_id, $post ) {
		if ( ! isset( $_POST['_hbs_seo'] ) || ! wp_verify_nonce( sanitize_key( $_POST['_hbs_seo'] ), 'hbs_seo' ) || ! current_user_can( 'edit_post', $post_id ) || wp_is_post_revision( $post_id ) ) {
			return;
		}
		update_post_meta( $post_id, '_hbs_seo_titel', sanitize_text_field( wp_unslash( $_POST['hbs_seo_titel'] ?? '' ) ) );
		update_post_meta( $post_id, '_hbs_seo_beschreibung', sanitize_textarea_field( wp_unslash( $_POST['hbs_seo_beschreibung'] ?? '' ) ) );
		update_post_meta( $post_id, '_hbs_noindex', empty( $_POST['hbs_noindex'] ) ? '' : '1' );
	}

	/* ------------------------------------------------------------ Ausgabe */

	private static function objekt_id() {
		if ( is_front_page() && 'page' === get_option( 'show_on_front' ) ) {
			return (int) get_option( 'page_on_front' );
		}
		if ( function_exists( 'is_shop' ) && is_shop() ) {
			return (int) wc_get_page_id( 'shop' );
		}
		if ( is_home() && get_option( 'page_for_posts' ) ) {
			return (int) get_option( 'page_for_posts' );
		}
		return is_singular() ? (int) get_queried_object_id() : 0;
	}

	public static function titel( $titel ) {
		$id = self::objekt_id();
		$t  = $id ? get_post_meta( $id, '_hbs_seo_titel', true ) : '';
		return $t ? $t : $titel;
	}

	public static function robots( $robots ) {
		$id = self::objekt_id();
		if ( ( $id && get_post_meta( $id, '_hbs_noindex', true ) ) || is_search() || ( function_exists( 'is_cart' ) && ( is_cart() || is_checkout() || is_account_page() ) ) ) {
			$robots['noindex'] = true;
			$robots['follow']  = true;
		} elseif ( ! is_404() ) {
			$robots['max-image-preview'] = 'large';
		}
		return $robots;
	}

	public static function beschreibung() {
		$id = self::objekt_id();
		if ( $id ) {
			$d = get_post_meta( $id, '_hbs_seo_beschreibung', true );
			if ( ! $d ) {
				$post = get_post( $id );
				$d    = has_excerpt( $id ) ? get_the_excerpt( $id ) : wp_strip_all_tags( strip_shortcodes( excerpt_remove_blocks( $post->post_content ) ) );
			}
		} elseif ( is_tax() || is_category() || is_tag() ) {
			$d = term_description();
		} else {
			$d = get_bloginfo( 'description' );
		}
		$d = trim( preg_replace( '/\s+/', ' ', wp_strip_all_tags( (string) $d ) ) );
		return mb_strlen( $d ) > 160 ? rtrim( mb_substr( $d, 0, 157 ) ) . '…' : $d;
	}

	private static function bild() {
		$id = self::objekt_id();
		if ( $id && has_post_thumbnail( $id ) ) {
			return wp_get_attachment_image_url( get_post_thumbnail_id( $id ), 'large' );
		}
		$standard = apply_filters( 'hbs_og_bild', '' );
		return $standard;
	}

	public static function kopf() {
		$d     = self::beschreibung();
		$titel = wp_get_document_title();
		$url   = is_singular() ? get_permalink() : home_url( add_query_arg( array() ) );
		$bild  = self::bild();
		echo "\n<!-- Hangboard Shop SEO -->\n";
		if ( $d ) {
			printf( "<meta name=\"description\" content=\"%s\">\n", esc_attr( $d ) );
		}
		$og = array(
			'og:locale'    => 'de_DE',
			'og:site_name' => get_bloginfo( 'name' ),
			'og:type'      => function_exists( 'is_product' ) && is_product() ? 'product' : ( is_singular( 'post' ) ? 'article' : 'website' ),
			'og:title'     => $titel,
			'og:description' => $d,
			'og:url'       => $url,
			'og:image'     => $bild,
		);
		foreach ( $og as $k => $v ) {
			if ( $v ) {
				printf( "<meta property=\"%s\" content=\"%s\">\n", esc_attr( $k ), esc_attr( $v ) );
			}
		}
		printf( "<meta name=\"twitter:card\" content=\"%s\">\n", $bild ? 'summary_large_image' : 'summary' );
		self::json_ld();
	}

	private static function json_ld() {
		$e     = HBS::einst();
		$graph = array();
		if ( is_front_page() ) {
			$org = array(
				'@type' => 'Organization',
				'@id'   => home_url( '/#organization' ),
				'name'  => get_bloginfo( 'name' ),
				'url'   => home_url( '/' ),
			);
			$logo = get_theme_mod( 'custom_logo' );
			if ( $logo ) {
				$org['logo'] = wp_get_attachment_image_url( $logo, 'full' );
			}
			if ( $e['email'] ) {
				$org['email'] = $e['email'];
			}
			if ( $e['telefon'] ) {
				$org['telephone'] = $e['telefon'];
			}
			if ( $e['strasse'] && $e['plz_ort'] ) {
				$org['address'] = array(
					'@type'          => 'PostalAddress',
					'streetAddress'  => $e['strasse'],
					'addressLocality' => $e['plz_ort'],
					'addressCountry' => 'DE',
				);
			}
			$same = array_values( array_filter( array( $e['instagram'], $e['youtube'] ) ) );
			if ( $same ) {
				$org['sameAs'] = $same;
			}
			$graph[] = $org;
			$graph[] = array(
				'@type'     => 'WebSite',
				'@id'       => home_url( '/#website' ),
				'url'       => home_url( '/' ),
				'name'      => get_bloginfo( 'name' ),
				'publisher' => array( '@id' => home_url( '/#organization' ) ),
				'inLanguage' => 'de-DE',
			);
		}
		if ( is_singular( 'page' ) ) {
			$faq = self::faq_aus_bloecken( get_post_field( 'post_content', get_queried_object_id() ) );
			if ( $faq ) {
				$graph[] = array(
					'@type'      => 'FAQPage',
					'mainEntity' => $faq,
				);
			}
		}
		if ( is_singular( 'post' ) ) {
			$graph = array_merge( $graph, self::artikel_schema( get_queried_object_id() ) );
		}
		if ( $graph ) {
			echo '<script type="application/ld+json">' . wp_json_encode( array( '@context' => 'https://schema.org', '@graph' => $graph ), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES ) . "</script>\n";
		}
	}

	/** BlogPosting und Brotkrumen für einen Ratgeber-Artikel. */
	private static function artikel_schema( $id ) {
		$url     = get_permalink( $id );
		$artikel = array(
			'@type'            => 'BlogPosting',
			'@id'              => $url . '#artikel',
			'headline'         => wp_strip_all_tags( get_the_title( $id ) ),
			'description'      => self::beschreibung(),
			'mainEntityOfPage' => $url,
			'datePublished'    => get_the_date( 'c', $id ),
			'dateModified'     => get_the_modified_date( 'c', $id ),
			'inLanguage'       => 'de-DE',
			'author'           => array( '@type' => 'Organization', 'name' => get_bloginfo( 'name' ), 'url' => home_url( '/' ) ),
			'publisher'        => array( '@type' => 'Organization', 'name' => get_bloginfo( 'name' ), 'url' => home_url( '/' ) ),
			'wordCount'        => count( preg_split( '/\s+/u', trim( wp_strip_all_tags( get_post_field( 'post_content', $id ) ) ), -1, PREG_SPLIT_NO_EMPTY ) ),
		);
		if ( has_post_thumbnail( $id ) ) {
			$artikel['image'] = wp_get_attachment_image_url( get_post_thumbnail_id( $id ), 'full' );
		}
		$kats = get_the_category( $id );
		if ( $kats ) {
			$artikel['articleSection'] = $kats[0]->name;
		}
		$logo = get_theme_mod( 'custom_logo' );
		if ( $logo ) {
			$artikel['publisher']['logo'] = array( '@type' => 'ImageObject', 'url' => wp_get_attachment_image_url( $logo, 'full' ) );
		}
		$krumen = array( array( 'Start', home_url( '/' ) ) );
		$blog   = (int) get_option( 'page_for_posts' );
		if ( $blog ) {
			$krumen[] = array( get_the_title( $blog ), get_permalink( $blog ) );
		}
		$krumen[] = array( wp_strip_all_tags( get_the_title( $id ) ), $url );
		$liste    = array();
		foreach ( $krumen as $n => $k ) {
			$liste[] = array( '@type' => 'ListItem', 'position' => $n + 1, 'name' => $k[0], 'item' => $k[1] );
		}
		return array( $artikel, array( '@type' => 'BreadcrumbList', 'itemListElement' => $liste ) );
	}

	/** Fragen/Antworten aus core/details-Blöcken (auch in Gruppen und Mustern). */
	public static function faq_aus_bloecken( $inhalt ) {
		$out  = array();
		$geh  = function ( $bloecke ) use ( &$geh, &$out ) {
			foreach ( $bloecke as $b ) {
				if ( 'core/pattern' === $b['blockName'] && ! empty( $b['attrs']['slug'] ) ) {
					$muster = WP_Block_Patterns_Registry::get_instance()->get_registered( $b['attrs']['slug'] );
					if ( $muster ) {
						$geh( parse_blocks( $muster['content'] ) );
					}
				}
				if ( 'core/details' === $b['blockName'] ) {
					$html = $b['innerHTML'] . implode( '', array_map( 'render_block', $b['innerBlocks'] ) );
					if ( preg_match( '#<summary>(.*?)</summary>#s', $html, $m ) ) {
						$frage   = wp_strip_all_tags( $m[1] );
						$antwort = trim( wp_strip_all_tags( preg_replace( '#<summary>.*?</summary>#s', '', $html ) ) );
						if ( $frage && $antwort ) {
							$out[] = array(
								'@type'          => 'Question',
								'name'           => $frage,
								'acceptedAnswer' => array(
									'@type' => 'Answer',
									'text'  => preg_replace( '/\s+/', ' ', $antwort ),
								),
							);
						}
					}
				}
				if ( ! empty( $b['innerBlocks'] ) ) {
					$geh( $b['innerBlocks'] );
				}
			}
		};
		$geh( parse_blocks( (string) $inhalt ) );
		return $out;
	}
}
