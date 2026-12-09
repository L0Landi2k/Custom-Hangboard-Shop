<?php
/**
 * Konfigurator-Markup. Dynamische Teile füllt assets/js/konfigurator.js.
 * Variablen: $p (WC_Product), $pid, $e (Einstellungen).
 *
 * @package HangboardShop
 */

defined( 'ABSPATH' ) || exit;
?>
<section class="hbk" id="konfigurator" data-hbk aria-label="Hangboard-Konfigurator">
	<header class="hbk-kopf">
		<div class="hbk-kopf__text">
			<p class="hbk-eyebrow">Konfigurator · CNC-gefräst in unserer Werkstatt</p>
			<h1 class="hbk-titel"><?php echo esc_html( $p->get_name() ); ?></h1>
			<p class="hbk-lead">Wähle ein Startbrett, zieh die Griffe dorthin, wo du sie haben willst, und stell jedes Maß auf den Millimeter ein. Was hier grün ist, können wir genau so fräsen.</p>
		</div>
		<div class="hbk-kopf__aktionen">
			<button type="button" class="hbk-icon" data-aktion="undo" aria-label="Rückgängig" title="Rückgängig (Strg+Z)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg></button>
			<button type="button" class="hbk-icon" data-aktion="redo" aria-label="Wiederholen" title="Wiederholen (Strg+Umschalt+Z)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/></svg></button>
			<button type="button" class="hbk-btn hbk-btn--ghost" data-aktion="merken" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>Speichern</button>
			<button type="button" class="hbk-btn hbk-btn--ghost" data-aktion="teilen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>Link teilen</button>
		</div>
	</header>

	<div class="hbk-vorlagen" role="group" aria-label="Startbrett wählen" data-vorlagen></div>

	<div class="hbk-merken" data-merken-form hidden>
		<form class="hbk-merken__form" data-merken-submit>
			<label for="hbk-merken-name">Name für dein Board</label>
			<input type="text" id="hbk-merken-name" maxlength="40" placeholder="z. B. Mein Keller-Board" data-merken-name>
			<button type="submit" class="hbk-btn hbk-btn--klein hbk-btn--primaer">Speichern</button>
			<button type="button" class="hbk-btn hbk-btn--klein" data-merken-abbrechen>Abbrechen</button>
		</form>
		<p class="hbk-klein">Wird nur in diesem Browser gespeichert. Für ein anderes Gerät oder zum Weitergeben nutze „Link teilen“.</p>
	</div>
	<details class="hbk-gemerkt" data-gemerkt hidden>
		<summary>Meine gespeicherten Boards <span data-gemerkt-anzahl></span></summary>
		<ul data-gemerkt-liste></ul>
	</details>

	<div class="hbk-main">
		<div class="hbk-buehne">
			<div class="hbk-werkzeugleiste">
				<div class="hbk-seg" role="group" aria-label="Ansicht">
					<button type="button" data-ansicht="2d" aria-pressed="true">Zeichnung</button>
					<button type="button" data-ansicht="3d" aria-pressed="false">3D-Ansicht</button>
				</div>
				<div class="hbk-seg hbk-seg--spiegel" role="group" aria-label="Anordnung der Griffe">
					<button type="button" data-spiegel="an" aria-pressed="true" title="Links und rechts bleiben immer gleich">Gespiegelt</button>
					<button type="button" data-spiegel="aus" aria-pressed="false" title="Jeder Griff wird einzeln platziert">Freie Anordnung</button>
				</div>
				<button type="button" class="hbk-info" data-info="spiegel" aria-label="Info: Gespiegelt oder frei">i</button>
				<div class="hbk-palette" data-palette><span class="hbk-label">Griff hinzufügen</span><button type="button" class="hbk-info" data-info="griffarten" aria-label="Info: Welche Griffe gibt es?">i</button></div>
			</div>
			<p class="hbk-spiegelhinweis" data-spiegelhinweis hidden><strong>Freie Anordnung:</strong> Griffe werden nicht mehr automatisch gespiegelt. Achtung, ungleich platzierte Griffe belasten Hände und Schultern ungleichmäßig. <span data-asym></span></p>
			<div class="hbk-flaeche">
				<svg class="hbk-svg" data-svg xmlns="http://www.w3.org/2000/svg" role="group" aria-label="Draufsicht auf dein Hangboard mit allen Griffen"></svg>
				<div class="hbk-3d" data-3d hidden>
					<p class="hbk-3d__lade">3D-Ansicht wird geladen …</p>
					<div class="hbk-3d__aktionen">
						<button type="button" class="hbk-btn hbk-btn--klein" data-aktion="foto">Bild speichern</button>
					</div>
					<p class="hbk-3d__hinweis">Ziehen zum Drehen · Scrollen zum Zoomen</p>
				</div>
			</div>
			<div class="hbk-buehne__fuss">
				<span class="hbk-legende"><i class="hbk-legende__griff"></i>Griff (dunkler = tiefer)</span>
				<span class="hbk-legende" data-legende-zone><i class="hbk-legende__zone"></i>Spannzone, bleibt frei</span>
				<span class="hbk-legende"><i class="hbk-legende__bereich"></i>möglicher Griffbereich</span>
				<span class="hbk-tasten">Ziehen oder <kbd>←</kbd><kbd>→</kbd><kbd>↑</kbd><kbd>↓</kbd> (mit <kbd>⇧</kbd> 10 mm) · <kbd>Entf</kbd> löscht</span>
				<span class="hbk-raster" role="group" aria-label="Raster beim Ziehen">Raster <button type="button" data-raster="5" aria-pressed="true">5 mm</button><button type="button" data-raster="1" aria-pressed="false">1 mm</button></span>
			</div>
		</div>

		<aside class="hbk-panel">
			<nav class="hbk-tabs" role="tablist" aria-label="Schritte">
				<button type="button" role="tab" id="hbk-tab-brett" aria-controls="hbk-p-brett" aria-selected="true" data-tab="brett"><span>1</span>Brett</button>
				<button type="button" role="tab" id="hbk-tab-griffe" aria-controls="hbk-p-griffe" aria-selected="false" data-tab="griffe"><span>2</span>Griffe</button>
				<button type="button" role="tab" id="hbk-tab-kante" aria-controls="hbk-p-kante" aria-selected="false" data-tab="kante"><span>3</span>Kante</button>
				<button type="button" role="tab" id="hbk-tab-montage" aria-controls="hbk-p-montage" aria-selected="false" data-tab="montage"><span>4</span>Montage</button>
			</nav>

			<div class="hbk-karte" role="tabpanel" id="hbk-p-brett" aria-labelledby="hbk-tab-brett" data-panel="brett">
				<h2 class="hbk-h2">Brett & Holz <small data-brett-info></small></h2>
				<div class="hbk-regler" data-regler="laenge_x"></div>
				<div class="hbk-regler" data-regler="hoehe_y"></div>
				<div class="hbk-regler" data-regler="dicke_z"></div>
				<h3 class="hbk-h3">Holzart <button type="button" class="hbk-info" data-info="holz" aria-label="Info: Holzart">i</button></h3>
				<div class="hbk-hoelzer" role="radiogroup" aria-label="Holzart" data-hoelzer></div>
				<button type="button" class="hbk-weiter" data-weiter="griffe">Weiter zu den Griffen <span aria-hidden="true">→</span></button>
			</div>

			<div class="hbk-karte" role="tabpanel" id="hbk-p-griffe" aria-labelledby="hbk-tab-griffe" data-panel="griffe" hidden>
				<h2 class="hbk-h2">Griffe <small data-griffe-info></small></h2>
				<div data-griff-editor></div>
				<h3 class="hbk-h3">Alle Griffe</h3>
				<ul class="hbk-griffliste" data-griffliste></ul>
				<button type="button" class="hbk-weiter" data-weiter="kante">Weiter zur Kante <span aria-hidden="true">→</span></button>
			</div>

			<div class="hbk-karte" role="tabpanel" id="hbk-p-kante" aria-labelledby="hbk-tab-kante" data-panel="kante" hidden>
				<h2 class="hbk-h2"><span>Oberkante <button type="button" class="hbk-info" data-info="kante" aria-label="Info: Oberkante">i</button></span></h2>
				<div class="hbk-kanten" role="radiogroup" aria-label="Form der Oberkante" data-kanten></div>
				<p class="hbk-klein" data-randinfo>Alle Bretter werden geschliffen und mit Hartwachsöl geölt. Kanten sind gebrochen, Griffe innen gerundet.</p>
				<button type="button" class="hbk-weiter" data-weiter="montage">Weiter zur Montage <span aria-hidden="true">→</span></button>
			</div>

			<div class="hbk-karte" role="tabpanel" id="hbk-p-montage" aria-labelledby="hbk-tab-montage" data-panel="montage" hidden>
				<h2 class="hbk-h2"><span>Befestigung <button type="button" class="hbk-info" data-info="befestigung" aria-label="Info: Befestigung">i</button></span></h2>
				<p class="hbk-klein">Wähle das passende Set für deine Wand oder hänge dein Brett portabel auf. Mehr dazu unter <a href="<?php echo esc_url( home_url( '/befestigung/' ) ); ?>">Befestigung & Montage</a>.</p>
				<div class="hbk-sets" data-sets></div>
			</div>

			<div class="hbk-summe" data-summe>
				<div class="hbk-summe__kopf">
					<div>
						<div class="hbk-summe__label">Dein Preis</div>
						<div class="hbk-summe__preis" data-preis>–</div>
						<div class="hbk-summe__steuer" data-steuer></div>
					</div>
					<div class="hbk-status" data-status></div>
				</div>
				<dl class="hbk-fakten" data-fakten></dl>
				<p class="hbk-versand" data-versand-info></p>
				<details class="hbk-aufstellung">
					<summary>Preisaufstellung</summary>
					<table data-aufstellung></table>
				</details>
				<div data-fehler></div>
				<div data-tipps></div>
				<form class="hbk-form" method="post" action="<?php echo esc_url( get_permalink( $pid ) ); ?>" data-form>
					<input type="hidden" name="add-to-cart" value="<?php echo esc_attr( $pid ); ?>">
					<input type="hidden" name="hbs_zustand" value="" data-feld-zustand>
					<div data-feld-sets></div>
					<div class="hbk-kaufen">
						<label class="hbk-menge"><span class="screen-reader-text">Menge</span>
							<button type="button" data-menge="-1" aria-label="Weniger">−</button><input type="number" name="quantity" value="1" min="1" max="20" inputmode="numeric" data-menge-feld><button type="button" data-menge="1" aria-label="Mehr">+</button>
						</label>
						<button type="submit" class="hbk-btn hbk-btn--primaer hbk-kaufen__btn" data-kaufen>In den Warenkorb</button>
					</div>
				</form>
				<ul class="hbk-vorteile">
					<li data-lieferzeit></li>
					<li data-versanddatum></li>
					<li>Massivholz, geschliffen und geölt</li>
					<li>Jede Konfiguration wird vor dem Fräsen von Hand geprüft</li>
				</ul>
			</div>
		</aside>
	</div>

	<div class="hbk-mobilbar" data-mobilbar>
		<div><span class="hbk-mobilbar__preis" data-preis-mobil>–</span><span class="hbk-mobilbar__status" data-status-mobil></span></div>
		<button type="button" class="hbk-btn hbk-btn--primaer" data-aktion="zum-kauf">Weiter</button>
	</div>

	<div class="hbk-infopop" role="dialog" aria-modal="false" data-infopop hidden><button type="button" class="hbk-infopop__zu" data-infopop-zu aria-label="Schließen">×</button><strong data-infopop-titel></strong><p data-infopop-text></p></div>
	<div class="hbk-toast" role="status" aria-live="polite" data-toast></div>
	<noscript><p class="hbk-noscript">Der Konfigurator braucht JavaScript. Schreib uns gern, wir gestalten dein Brett auch per E-Mail.</p></noscript>
</section>
