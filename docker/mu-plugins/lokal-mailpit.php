<?php
/**
 * NUR LOKAL (Docker): Alle E-Mails an Mailpit schicken (http://localhost:8025).
 * Dieser Ordner wird nicht auf den Live-Server kopiert.
 */
if ( 'local' !== wp_get_environment_type() ) {
	return;
}
add_action(
	'phpmailer_init',
	function ( $m ) {
		$m->isSMTP();
		$m->Host     = 'mailpit';
		$m->Port     = 1025;
		$m->SMTPAuth = false;
		$m->SMTPAutoTLS = false;
	}
);
