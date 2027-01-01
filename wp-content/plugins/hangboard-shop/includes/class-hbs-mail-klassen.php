<?php
/**
 * Eigene WooCommerce-Mails. Wird erst geladen, wenn WooCommerce die Mail-Klassen sammelt
 * (WC_Email existiert dann sicher). Texte sind in WooCommerce → Einstellungen → E-Mails anpassbar.
 *
 * @package HangboardShop
 */

defined( 'ABSPATH' ) || exit;

/** Gemeinsamer Aufbau: WooCommerce-Kopf/-Fuß, eigener Text, optional Bestelldetails. */
abstract class HBS_Mail_Basis extends WC_Email {

	public function __construct() {
		$this->customer_email = true;
		$this->email_type     = 'html';
		parent::__construct();
		$this->placeholders = array_merge(
			$this->placeholders,
			array(
				'{order_number}' => '',
				'{vorname}'      => '',
			)
		);
	}

	public function get_default_additional_content() {
		return '';
	}

	/** Haupttext der Mail als HTML-Absätze. */
	abstract protected function absaetze();

	/** Bestelltabelle anzeigen? */
	protected function mit_bestellung() {
		return true;
	}

	protected function vorbereiten( $order_id, $order = false ) {
		if ( $order_id && ! is_a( $order, 'WC_Order' ) ) {
			$order = wc_get_order( $order_id );
		}
		if ( ! is_a( $order, 'WC_Order' ) ) {
			return false;
		}
		$this->object                         = $order;
		$this->recipient                      = $order->get_billing_email();
		$this->placeholders['{order_number}'] = $order->get_order_number();
		$this->placeholders['{order_date}']   = wc_format_datetime( $order->get_date_created() );
		$this->placeholders['{vorname}']      = $order->get_billing_first_name();
		return true;
	}

	public function get_content_html() {
		ob_start();
		do_action( 'woocommerce_email_header', $this->get_heading(), $this );
		echo '<p>' . esc_html( 'Hallo ' . ( $this->object->get_billing_first_name() ? $this->object->get_billing_first_name() : '' ) ) . ',</p>';
		foreach ( $this->absaetze() as $a ) {
			echo '<p>' . wp_kses_post( $a ) . '</p>';
		}
		if ( $this->mit_bestellung() ) {
			do_action( 'woocommerce_email_order_details', $this->object, false, false, $this );
		}
		$extra = $this->get_additional_content();
		if ( $extra ) {
			echo wp_kses_post( wpautop( wptexturize( $extra ) ) );
		}
		do_action( 'woocommerce_email_footer', $this );
		return ob_get_clean();
	}

	public function get_content_plain() {
		$t  = 'Hallo ' . $this->object->get_billing_first_name() . ",\n\n";
		$t .= implode( "\n\n", array_map( 'wp_strip_all_tags', $this->absaetze() ) ) . "\n\n";
		if ( $this->mit_bestellung() ) {
			ob_start();
			do_action( 'woocommerce_email_order_details', $this->object, false, true, $this );
			$t .= ob_get_clean();
		}
		$extra = $this->get_additional_content();
		if ( $extra ) {
			$t .= "\n" . wp_strip_all_tags( wptexturize( $extra ) ) . "\n";
		}
		return $t . "\n" . wp_specialchars_decode( get_bloginfo( 'name' ), ENT_QUOTES );
	}
}

/** "Wir fertigen dein Hangboard" – bei Wechsel auf den Status „In Fertigung“. */
class HBS_Mail_Fertigung extends HBS_Mail_Basis {

	public function __construct() {
		$this->id          = 'hbs_in_fertigung';
		$this->title       = 'Hangboard in Fertigung';
		$this->description = 'Geht an den Kunden, sobald du die Bestellung auf „In Fertigung“ setzt (einzeln oder per Sammelaktion).';
		parent::__construct();
		foreach ( array( 'processing', 'on-hold', 'pending' ) as $von ) {
			add_action( 'woocommerce_order_status_' . $von . '_to_' . HBS_Mails::STATUS . '_notification', array( $this, 'trigger' ), 10, 2 );
		}
	}

	public function get_default_subject() {
		return 'Dein Hangboard ist jetzt in der Werkstatt (Bestellung {order_number})';
	}

	public function get_default_heading() {
		return 'Wir fertigen dein Hangboard';
	}

	protected function absaetze() {
		$e = HBS::einst();
		$a = array( 'gute Nachricht: Dein Brett liegt ab heute auf unserer Werkbank. Wir fräsen es genau nach deiner Konfiguration, schleifen es von Hand und ölen es.' );
		if ( (int) $e['fertigung_max'] > 0 ) {
			$a[] = 'Voraussichtlich ist es bis <strong>' . esc_html( HBS_Mails::datum_in_werktagen( $e['fertigung_max'] ) ) . '</strong> versandbereit. Sobald es unterwegs ist, bekommst du noch eine Mail.';
		}
		$a[] = 'Hier noch einmal dein Board:';
		return $a;
	}

	public function trigger( $order_id, $order = false ) {
		$this->setup_locale();
		if ( $this->vorbereiten( $order_id, $order ) && $this->is_enabled() && $this->get_recipient() ) {
			$this->send( $this->get_recipient(), $this->get_subject(), $this->get_content(), $this->get_headers(), $this->get_attachments() );
		}
		$this->restore_locale();
	}
}

/** Bitte um Bewertung – nur mit Einwilligung an der Kasse, X Tage nach „Fertiggestellt“. */
class HBS_Mail_Bewertung extends HBS_Mail_Basis {

	public function __construct() {
		$this->id          = 'hbs_bewertung';
		$this->title       = 'Bitte um Bewertung';
		$this->description = 'Geht einmalig an Kunden, die an der Kasse zugestimmt haben, einige Tage nach „Fertiggestellt“ (Tage: WooCommerce → Hangboard).';
		parent::__construct();
	}

	public function get_default_subject() {
		return 'Wie trainiert es sich mit deinem Hangboard?';
	}

	public function get_default_heading() {
		return 'Wie gefällt dir dein Board?';
	}

	protected function mit_bestellung() {
		return false;
	}

	protected function absaetze() {
		$url = HBS::einst()['bewertung_url'];
		$a   = array( 'dein Hangboard ist jetzt seit ein paar Tagen bei dir. Wir hoffen, es hängt sicher und die ersten Einheiten haben Spaß gemacht.' );
		if ( $url ) {
			$a[] = 'Wir sind eine kleine Werkstatt und freuen uns sehr über eine kurze Bewertung: <a href="' . esc_url( $url ) . '">Hier bewerten</a>. Das dauert keine zwei Minuten.';
			$a[] = 'Ein Foto deines montierten Boards freut uns besonders. Antworte dafür einfach auf diese Mail.';
		} else {
			$a[] = 'Wir sind eine kleine Werkstatt und freuen uns sehr über deine Meinung. Antworte einfach auf diese Mail, gern mit einem Foto deines montierten Boards.';
		}
		$a[] = 'Du hast dieser einen Mail an der Kasse zugestimmt. Weitere Mails dieser Art schicken wir dir nicht.';
		return $a;
	}

	public function trigger( $order_id, $order = false ) {
		$this->setup_locale();
		if ( $this->vorbereiten( $order_id, $order ) && $this->is_enabled() && $this->get_recipient() ) {
			if ( $this->send( $this->get_recipient(), $this->get_subject(), $this->get_content(), $this->get_headers(), $this->get_attachments() ) ) {
				$this->object->update_meta_data( '_hbs_bewertung_gesendet', gmdate( 'c' ) );
				$this->object->save();
			}
		}
		$this->restore_locale();
	}
}
