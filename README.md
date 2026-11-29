# SecCmsElements

Erweitert Shopware 6.6 um die neue Erlebniswelten-Blockkategorie **SEC Elements** und den dynamischen Block **Tabs** mit frei auswählbaren Shopware-CMS-Elementen.

## Beschreibung

In **Inhalte → Erlebniswelten** steht unter der Blockkategorie **SEC Elements** der Block **Tabs** zur Verfügung.

- Ein neuer Tabs-Block enthält **Tab 1** und **Tab 2**, jeweils mit dem Standard-CMS-Element Text.
- Über **Tab hinzufügen** lassen sich beliebig viele weitere Tabs mit dem Standard-CMS-Element Text ergänzen.
- Die Namen sind über das Feld **Tab-Name** frei editierbar.
- Über den nativen Austausch-Dialog des CMS-Slots lässt sich pro Tab ein anderes CMS-Element zuweisen.
- Das Element wird als eigener nativer Shopware-CMS-Slot gespeichert. Seine gewöhnlichen Einstellungen sind anschließend über das Zahnrad des aktiven CMS-Slots erreichbar; der normale Austausch-Dialog ist ebenfalls verfügbar.
- Tabs lassen sich bis auf einen letzten Tab entfernen. Entfernte Tab-Slots und ihr Inhalt werden beim Speichern der Erlebniswelt gelöscht.
- Im Storefront sind Tabs ohne zusätzliches JavaScript per Tastatur und Maus als Radio-Tab-Interface bedienbar.

Optional lässt sich im Tabs-Block **Höhe des größten Tabs beibehalten** aktivieren (standardmäßig deaktiviert). Die Einstellung gilt für den gesamten Block und wird unter `secCmsElementsPreserveHeight` in dessen Zusatzfeldern gespeichert. CSS Grid legt alle Panels in dieselbe Rasterzeile; ausgeblendete Panels bestimmen weiterhin deren Höhe. Die Tab-Beschriftungen werden bei aktivierter Option in gleich breiten Spalten dargestellt und können umbrechen. Dynamisch nachgeladene Inhalte können die Höhe weiterhin verändern. Es wird kein zusätzliches Storefront-JavaScript benötigt. Die Einstellung ist nicht besucherabhängig und benötigt keine besonderen Reverse-Proxy-Regeln.

Die Reihenfolge und Titel der Tabs werden in `cms_block.custom_fields` unter `secCmsElementsTabs` gespeichert. Jeder Tab besitzt einen zugehörigen Datensatz in `cms_slot`. Standard-CMS-Elemente werden dadurch im regulären Shopware-CMS-Resolver verarbeitet, einschließlich eigener CMS-Resolver von Erweiterungen.

**Hinweise:** Die Tab-Beschriftungen gelten global für den CMS-Block; sie sind derzeit nicht je Sprache separat übersetzbar. Im Storefront werden inaktive Inhalte nur ausgeblendet, nicht verzögert geladen. CMS-Elemente mit speziellen Anforderungen an Sichtbarkeit oder Initialisierung (z. B. einige Slider) sollten separat geprüft werden. Der Block ist für den Hauptbereich der Erlebniswelten konzipiert.

Die Bedienelemente der Administration verwenden automatisch geladene Snippets für Deutsch (de-DE) und Englisch (en-GB). Die Sprache richtet sich nach der Administrationssprache, nicht nach der Sprache der Erlebniswelt.

## Installation

1. ZIP entpacken und den Ordner `SecCmsElements` nach `custom/plugins/` kopieren.
2. In der Shopware-Installation ausführen:

   ```bash
   bin/console plugin:refresh
   bin/console plugin:install --activate SecCmsElements
   bin/build-js.sh
   bin/console theme:compile
   bin/console cache:clear
   ```

3. Die Shopware-Administration neu laden und unter **Inhalte → Erlebniswelten** den Block **SEC Elements → Tabs** einfügen.
4. Einen Tab wählen, dessen Namen bearbeiten, ein CMS-Element auswählen und die Erlebniswelt speichern.

Bereits gespeicherte Tabs bleiben bei einem Update unverändert; dies gilt auch für leere Platzhalter aus Version 1.0.0. Diese können über den nativen Austausch-Dialog ersetzt werden.

Für Updates: `bin/console plugin:update SecCmsElements` und anschließend erneut Administration und Theme bauen.

**Build-Hinweis:** Dieses Quellcode-Paket enthält keine vorgebauten Administration- oder Theme-Artefakte. Die beiden genannten Build-Schritte sind deshalb erforderlich. Ohne Administration-Build ist der Block nicht im Editor verfügbar.

## Voraussetzungen

Shopware 6.6.x mit installierter Storefront und funktionierendem Administration-/Theme-Build.

## Lizenz

MIT
