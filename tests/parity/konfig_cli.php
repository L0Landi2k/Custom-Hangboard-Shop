<?php
// CLI fuer den Konfigurator-Paritaetstest: stdin {"einst":..., "faelle":[zustand,...]}
define( 'HBS_CLI', true );
$inc = __DIR__ . '/../../wp-content/plugins/hangboard-shop/includes/';
require $inc . 'class-hbs-hops-generator.php';
require $inc . 'class-hbs-konfiguration.php';
$in    = json_decode( stream_get_contents( STDIN ), true );
$einst = array_merge( HBS_Konfiguration::standard_einstellungen(), $in['einst'] ?? array() );
if ( ! empty( $in['nur_cfg'] ) ) {
	echo json_encode( HBS_Konfiguration::js_cfg( $einst ) );
	exit;
}
$cfg = HBS_Konfiguration::werkzeug_cfg( $einst );
$out = array();
foreach ( $in['faelle'] as $z ) {
	$r  = HBS_Konfiguration::pruefe( $z, $einst );
	$wz = array();
	if ( $r['bestellung'] ) {
		foreach ( $r['bestellung']['elemente'] as $e ) {
			$wz[] = $e['werkzeug'];
		}
	}
	$out[] = array(
		'ok'     => $r['ok'],
		'fehler' => $r['fehler'],
		'preis'  => $r['zustand'] ? HBS_Konfiguration::preis( $r['zustand'], $einst ) : null,
		'kg'     => $r['zustand'] ? HBS_Konfiguration::gewicht( $r['zustand'], $einst ) : null,
		'wz'     => $wz,
	);
}
echo json_encode( $out );
