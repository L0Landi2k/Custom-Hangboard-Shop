<?php
// CLI fuer den Paritaetstest: liest [{"best":..,"cfg":..}, ...] von stdin, gibt [{"ok":bool,"text"|"fehler"}] aus.
define( 'HBS_CLI', true );
require __DIR__ . '/../../wp-content/plugins/hangboard-shop/includes/class-hbs-hops-generator.php';
$faelle = json_decode( stream_get_contents( STDIN ), true );
$out    = array();
foreach ( $faelle as $fall ) {
	try {
		$erg   = HBS_Hops_Generator::erzeuge( $fall['best'], $fall['cfg'] );
		$out[] = array( 'ok' => true, 'text' => $erg['text'] );
	} catch ( HBS_Pruef_Fehler $e ) {
		$out[] = array( 'ok' => false, 'fehler' => $e->getMessage() );
	}
}
echo json_encode( $out );
