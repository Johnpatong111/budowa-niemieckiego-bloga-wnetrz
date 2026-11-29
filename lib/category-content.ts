import type { CategorySlug } from './articles'

export type CategoryGuide = {
  eyebrow: string
  heading: string
  sections: { heading: string; paragraphs: string[] }[]
  links: { href: string; label: string }[]
}

/**
 * Ergänzender, einzigartiger Text pro Kategorie.
 *
 * Die reinen Artikellisten waren mit 150–250 Wörtern zu dünn für
 * Kategorieseiten. Diese Blöcke liefern echten Orientierungswert und
 * verlinken zugleich auf die passenden Ratgeber und Rechner.
 */
export const CATEGORY_GUIDES: Record<CategorySlug, CategoryGuide> = {
  beleuchtung: {
    eyebrow: 'Orientierung',
    heading: 'Beleuchtung planen: Lichtmenge, Lichtfarbe und Leuchten',
    sections: [
      {
        heading: 'Zuerst die Aufgabe, dann die Leuchte',
        paragraphs: [
          'Gute Beleuchtung beginnt nicht im Lampengeschäft, sondern mit der Frage, was in einem Raum passieren soll. Lesen, Kochen, Arbeiten und Entspannen brauchen unterschiedlich viel Licht an unterschiedlichen Stellen. Wer zuerst die Lichtaufgaben sammelt, erkennt schnell, dass eine einzelne Deckenleuchte fast nie ausreicht.',
          'Als Faustregel gilt: Für die Grundhelligkeit werden je nach Nutzung etwa 100 bis 300 Lumen pro Quadratmeter benötigt. Diese Lichtmenge verteilt sich auf mehrere Leuchten. Ein Wohnzimmer mit 25 Quadratmetern kommt so auf rund 2.500 bis 3.750 Lumen, die sich auf Deckenlicht, Stehlampe und Akzentlicht aufteilen lassen.',
        ],
      },
      {
        heading: 'Lichtfarbe und Farbwiedergabe richtig wählen',
        paragraphs: [
          'Warmweißes Licht zwischen 2.700 und 3.000 Kelvin wirkt in Wohnräumen gemütlich. In der Küche oder am Arbeitsplatz kann neutralweißes Licht mit 4.000 Kelvin die Konzentration unterstützen. Wichtig ist eine einheitliche Lichtfarbe pro Raum, sonst entstehen unruhige Farbstiche.',
          'Für Materialien und Textilien lohnt ein Farbwiedergabeindex von mindestens Ra 90. Holz, Leinen und Wandfarben erscheinen damit natürlicher. Bei dimmbaren Leuchten sollte außerdem der Dimmer zur LED passen, sonst flackert das Licht oder die Lampe lässt sich nicht weit genug herunterdimmen.',
        ],
      },
      {
        heading: 'Typische Planungsfehler vermeiden',
        paragraphs: [
          'Häufige Fehler sind blendende Leuchten auf Augenhöhe, ein zu enger Lichtkegel über dem Esstisch und fehlendes Licht in Fluren oder Treppen. Prüfen Sie die Position der Leuchten am besten mit einem provisorischen Aufbau, bevor Kabel verlegt oder Deckenauslässe gesetzt werden.',
          'Für die erste Einschätzung hilft der Lumen-Rechner. Wer bereits Leuchtmittel besitzt, kann mit dem LED-Ersparnis-Rechner zusätzlich prüfen, ob ein Wechsel wirtschaftlich sinnvoll ist.',
        ],
      },
    ],
    links: [
      { href: '/ratgeber/lumen-rechner', label: 'Lumen-Rechner öffnen' },
      { href: '/artikel/lichtplanung-ohne-geheimnisse', label: 'Lichtplanung Schritt für Schritt' },
      { href: '/artikel/led-flackert-ursachen-loesungen', label: 'LED-Flackern eingrenzen' },
    ],
  },
  zuhause: {
    eyebrow: 'Orientierung',
    heading: 'Zuhause reparieren: erst prüfen, dann handeln',
    sections: [
      {
        heading: 'Vom Symptom zur Ursache',
        paragraphs: [
          'Viele Probleme im Haushalt sehen nach einem großen Eingriff aus, haben aber eine kleine Ursache. Ein Heizkörper, der oben kalt bleibt, deutet meist auf Luft im System hin. Ein feuchter Fleck an der Wand ist häufig eine Wärmebrücke oder eine undichte Fuge – nicht automatisch ein Baumangel.',
          'Bevor Sie Werkzeug oder Chemie einsetzen, lohnt eine kurze Diagnose: Betrifft das Problem nur eine Stelle oder den ganzen Raum? Tritt es nach einer bestimmten Nutzung auf? Hat sich am Gebäude, an der Lüftung oder an der Heizung etwas verändert? Diese Fragen grenzen die Ursache oft schneller ein als der Griff zum Reparaturhandbuch.',
        ],
      },
      {
        heading: 'Sicherheit geht vor Perfektion',
        paragraphs: [
          'Arbeiten an festen Stromleitungen, Gasgeräten oder starkem Schimmelbefall gehören in die Hand von Fachbetrieben. Das gilt auch, wenn Wasser austritt, Brandgeruch entsteht oder der Druck einer Heizungsanlage unklar ist. Eigenleistung ist sinnvoll bei oberflächlichen Reinigungsarbeiten, dem Entlüften von Heizkörpern, dem Einstellen von Fenstern oder dem Austausch kleiner Verschleißteile.',
          'Für ein gesundes Raumklima sind außerdem regelmäßiges Stoßlüften und eine Luftfeuchtigkeit zwischen 40 und 60 Prozent wichtiger als teure Luftreiniger. Wer diese Basis beherrscht, verhindert viele Folgeprobleme.',
        ],
      },
    ],
    links: [
      { href: '/artikel/schimmel-selbst-entfernen', label: 'Schimmel richtig entfernen' },
      { href: '/artikel/heizkoerper-wird-nicht-warm', label: 'Heizkörper wird nicht warm' },
      { href: '/artikel/richtig-lueften-im-winter', label: 'Richtig lüften im Winter' },
    ],
  },
  interieur: {
    eyebrow: 'Orientierung',
    heading: 'Interieur planen: Material, Farbe und Raumwirkung',
    sections: [
      {
        heading: 'Eine ruhige Basis statt vieler Einzelstücke',
        paragraphs: [
          'Ein stimmiges Interieur entsteht selten durch viele neue Möbel, sondern durch wenige gut gewählte Materialien. Holz, Leinen, Wolle und Keramik bringen unterschiedliche Oberflächen ins Spiel, ohne den Raum zu überladen. Wiederholen Sie zwei bis drei Materialien an mehreren Stellen, damit ein roter Faden entsteht.',
          'Farbe wirkt dabei nie allein. Tageslicht, Himmelsrichtung und künstliche Beleuchtung verändern jeden Ton. Ein Nordzimmer braucht eher warme Sand-, Creme- oder Apricottöne, während ein sonniges Südzimmer auch kühlere Farben verträgt. Streichen Sie Probeflächen und beurteilen Sie sie morgens, mittags und abends.',
        ],
      },
      {
        heading: 'Kleine Räume größer wirken lassen',
        paragraphs: [
          'Helle Flächen, Möbel auf Beinen und ein sichtbarer Boden lassen kleine Räume großzügiger erscheinen. Multifunktionale Möbel wie ein Bett mit Stauraum oder ein ausziehbarer Tisch sparen Fläche, ohne den Alltag einzuschränken. Ein großer Spiegel gegenüber dem Fenster vervielfacht das Tageslicht.',
          'Wichtig ist auch hier die Lichtplanung: Mehrere kleine Lichtinseln schaffen Zonen für Wohnen, Arbeiten und Lesen. Eine einzelne Deckenleuchte macht den Raum dagegen flach und unruhig. Der Farbmengen-Rechner hilft, den Materialbedarf vor dem Einkauf zu schätzen.',
        ],
      },
    ],
    links: [
      { href: '/artikel/wandfarbe-auswaehlen', label: 'Wandfarbe auswählen' },
      { href: '/artikel/kleine-wohnung-einrichten', label: 'Kleine Wohnung einrichten' },
      { href: '/ratgeber/farbmengen-rechner', label: 'Farbmenge berechnen' },
    ],
  },

  garten: {
    eyebrow: 'Orientierung',
    heading: 'Garten pflegen: saisonale Aufgaben richtig timen',
    sections: [
      {
        heading: 'Der Kalender entscheidet mit',
        paragraphs: [
          'Gartenarbeit ist stark vom Zeitpunkt abhängig. Rasen vertikutieren funktioniert am besten, wenn der Boden warm genug ist und das Gras aktiv wächst. Im Herbst geht es dagegen darum, Pflanzen, Leitungen und Geräte vor Frost zu schützen. Wer diese Fenster kennt, spart Arbeit und vermeidet Schäden.',
          'Ein guter Rhythmus ist: im Frühjahr den Rasen belüften und nachsäen, im Sommer gezielt wässern, im Herbst Laub entfernen und Kübelpflanzen winterfest machen. Ein Bodentest oder zumindest die Beobachtung, wo Wasser stehen bleibt, hilft bei der Planung mehr als ein starrer Wochenplan.',
        ],
      },
      {
        heading: 'Licht und Wasser sparsam einsetzen',
        paragraphs: [
          'Solarleuchten sind eine unkomplizierte Lösung für Wege und Beete, wenn keine Kabel verlegt werden sollen. Für sicherheitsrelevante Bereiche wie Treppen oder den Eingang ist eine netzgebundene Lösung zuverlässiger. Achten Sie bei Solarleuchten auf eine austauschbare Batterie und mindestens IP44, besser IP65.',
          'Beim Gießen gilt: seltener, dafür durchdringend. Kurze tägliche Wassergaben fördern flache Wurzeln und verdunsten schneller. Mulch aus Laub, Rinde oder Kompost hält die Feuchtigkeit länger im Boden und schützt zugleich vor starkem Temperaturwechsel.',
        ],
      },
    ],
    links: [
      { href: '/artikel/garten-winterfest-machen', label: 'Garten winterfest machen' },
      { href: '/artikel/rasen-vertikutieren', label: 'Rasen vertikutieren' },
      { href: '/artikel/gartenbeleuchtung-solar', label: 'Gartenbeleuchtung mit Solar' },
    ],
  },
  ratgeber: {
    eyebrow: 'Orientierung',
    heading: 'Ratgeber richtig nutzen: Rechner, Anleitungen und Grenzen',
    sections: [
      {
        heading: 'Rechner liefern Orientierung, keine Messung',
        paragraphs: [
          'Unsere Rechner arbeiten mit dokumentierten Richtwerten und nachvollziehbaren Formeln. Der Lumen-Rechner schätzt die benötigte Lichtmenge aus Raumfläche und Nutzung, der Farbmengen-Rechner den Materialbedarf aus Wandfläche und Ergiebigkeit. Der LED-Ersparnis-Rechner vergleicht Leistungsaufnahme, Brennstunden und Strompreis.',
          'Die Ergebnisse sind bewusst als Korridor angegeben. Raumhöhe, Untergrund, Tageslicht, Leuchtenwirkungsgrad und persönliches Empfinden können den tatsächlichen Bedarf verändern. Nutzen Sie den Wert als Startpunkt und passen Sie ihn an Ihre Situation an.',
        ],
      },
      {
        heading: 'Anleitungen Schritt für Schritt umsetzen',
        paragraphs: [
          'Alle praktischen Anleitungen sind so aufgebaut, dass Sie zuerst die Ursache prüfen, dann die notwendigen Werkzeuge bereitstellen und erst anschließend mit der Arbeit beginnen. Diese Reihenfolge verhindert unnötige Käufe und vermeidet typische Fehler wie das trockene Abwischen von Schimmel oder das zu tiefe Vertikutieren.',
          'Bei Arbeiten an Strom, Gas, Statik oder größeren Wasserschäden endet die Eigenleistung. Der Ratgeber nennt jeweils, wann ein Fachbetrieb die sicherere und oft günstigere Wahl ist. So bleibt die Anleitung praktisch, ohne Sicherheitsrisiken zu verharmlosen.',
        ],
      },
    ],
    links: [
      { href: '/ratgeber', label: 'Alle Rechner im Überblick' },
      { href: '/artikel/fugen-erneuern', label: 'Fugen erneuern' },
      { href: '/ueber-uns', label: 'Redaktion und Methodik' },
    ],
  },
}

