# Sundowner Website — Briefing für Claude Code
Stand: 14.07.2026 · Website: www.sundowner-magdeburg.de

Kontext: Alle Änderungen unten sind mit Andreas final abgestimmt. Bitte 1:1 umsetzen,
Ton/Struktur der bestehenden Seite beibehalten (Kicker = kurze direkte Frage,
Headline = thematischer Begriff/Aussage, Button = kurzes funktionales Label).

---

## 1. Anmelde-CTA im Hero (fehlt aktuell komplett)

**Neue Section/Block im Hero-Bereich, sichtbar direkt beim Landen auf der Seite.**

- Kicker: „Wartest du auf ein Zeichen?"
- Headline: „Das hier ist es."
- Button: „Team anmelden"

**Verlinkung:** Der Button soll IMMER auf den aktuell relevanten/offenen Tourstop
zeigen — nicht auf einen festen externen Link, da jeder Stop eine eigene
Anmelde-Adresse hat.

Empfohlene Umsetzung (bitte technisch beste Variante wählen):
- Option A: Anker-Link zur Termine-Section (`#termine`), dort ist der offene
  Stop bereits erkennbar markiert.
- Option B (sauberer, falls machbar): fester Pfad wie `/anmelden`, der
  serverseitig/clientseitig automatisch auf den nächsten offenen Stop
  weiterleitet, sodass der Hero-Button sich nie ändern muss.

---

## 2. Preis-Hinweis in „So funktioniert's"

Neuer Block, eingefügt in die „So funktioniert's"-Section (z.B. nach den
Fairplay-Regeln oder vor Ergebniseintragung):

```
💶 Kosten
40€ pro Team — auf 4 Leute runtergerechnet 10€.
Günstiger kriegst du weder 4 Stunden Turnierfeeling
noch die Chance auf Pott und Ruhm.
```

---

## 3. Niveau-Hinweis in den Fairplay-Regeln

**Bestehenden Block „🤝 Fairplay-Regeln" um eine Zeile erweitern:**

```
🤝 Fairplay-Regeln
✅ Standard-Hallenregeln
❌ Übers-Netz-Pritschen nicht erlaubt
⚖️ Bei Uneinigkeit gilt: Nullball
👥 Keine Geschlechterregel
🎯 Im Niveau flexibel — von „war noch nie am Netz" bis
   „Ex-Vereinsspieler", hier ist jeder richtig, Hauptsache Bock.
```

(Passt zum bestehenden Running Gag „Im Niveau Flexibel" aus der Hall of Fame 2022.)

---

## 4. Merch-Teaser: Trikots 2027 (neue Section)

**Zweck:** Unverbindlicher Interessens-Check, KEINE echte Vorbestellung mit
Zahlung — Andreas kennt Menge/Preis/Umsetzung noch nicht. Ziel ist reine
Bedarfsermittlung mit möglichst wenig Reibung.

- Kicker: „Schon dein Lieblingstrikot gesehen?"
- Headline: „Trikots 2027"
- Button: „Interesse zeigen"

Blurb-Text:
```
Wir planen offizielle Sundowner-Trikots für die nächste Saison —
Design steht, Menge und Preis noch nicht. Trag dich unverbindlich
ein, auch fürs ganze Team. Kein Risiko, keine Zahlung — nur ein
Fingerzeig für uns, wie viele wir brauchen.
```

**Formular-Felder (einfaches Formular, z.B. Google Form eingebettet
oder verlinkt — kein Shop-System nötig):**
1. Name / Kontakt (E-Mail)
2. „Für wie viele Trikots interessierst du dich?" → Zahl-Eingabe (1–4+),
   damit auch fürs komplette Team eingetragen werden kann
3. Optional: Größen-Feld, Mehrfacheingabe möglich (z.B. „2×M, 1×L")

---

## 5. Archiv-Saison-Karten (Design + Workflow)

**Kartendesign pro archivierter Saison** (gleicher Card-Stil wie bestehende
„📅 Saison 2025"-Einträge, aber mit festem Inhalt statt Live-Daten):

```
📅 Saison [Jahr] · [X] Stops
🏆 [Sieger-Team]
🥈 [2. Platz]  🥉 [3. Platz]
✨ [Highlight-Stat oder Easter Egg, z.B. „Stehaufmännchen des Jahres"]
[optional Button: „Volles Leaderboard" — nur wenn Daten vollständig vorliegen]
```

**Sonderfall Saison 2020** (Daten laut Impressum „nicht mehr genau bekannt"):
```
📅 Saison 2020 · Erste Saison
🕵️ Details verschollen im Sand
```

**Workflow Saisonübergang 2026 → 2027** (nach Stop 6, wenn Saison 2026 endet):
1. Aktuelle Leaderboard- und Head-to-Head-Daten der Saison 2026 in eine neue
   Archiv-Karte „Saison 2026" übertragen (kopieren, nicht verschieben —
   All-Time-Stats bauen weiter auf den Rohdaten auf).
2. Hall of Fame um den Saisonsieger 2026 ergänzen.
3. „Termine" und „Leaderboard" auf der Live-Seite leeren, Platzhalter
   „Termine 2027 folgen" einsetzen.
4. Neue Saison-Karte 2027 als Kopiervorlage aus obigem Format anlegen,
   damit der Prozess jedes Jahr wiederholbar ist.

---

## Offene Punkte (nicht Teil dieses Briefings, aber vermerkt)
- Mitspieler-/Team-Suche („Sandmates"-Projekt) — eigenständiges Feature,
  noch nicht spezifiziert.
- Jersey-Bestellmenge/-preis für 2027 hängt vom Ergebnis des
  Merch-Teasers ab.
