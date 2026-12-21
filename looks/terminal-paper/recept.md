# Recept: Terminal Paper

Termkit-systemet i pappers-temat, samma som TIDE. Byggd för COMMITTED ($COMMITTED, "Is the dev actually shipping?"), en checker på pump.fun som betygsätter GitHub-repot bakom ett coin. Demon i `demo/` är COMMITTED-sajten med riktig live-data, hämtad från COMMITTED:s API (committed-theta.vercel.app).

## Förebild
- Länk: https://tide-pink-two.vercel.app (TIDE, Liams egen termkit-sajt)
- Vad Liam gillade: valde stilen med "denna stil" när han skickade TIDE-länken, och sa "ser bra ut" om första skärmen för COMMITTED. Han hade då förkastat en ljus "kodgranskning på papper"-look med Martian Grotesk och stämpel som ful.

## Känsla
Hela sidan är en terminalsession på varmt papper: allt i mono, en blinkande markör, och ett pixelobjekt som står på papperet och kastar en lång skugga.

## Passar till
Checker, verktyg, scanner, index. Allt där ett kommando ger en utskrift: en CA in, en rapport ut.

## Första skärmen
Två kolumner på desktop, en på mobil.
- **Header (sticky):** liten pixel-logga (samma objekt som pfp:n) + namnet i mono 600, nav i grå mono, en "Live · …"-lampa (grön fyrkant som blinkar) och en Buy-knapp med hård skugga.
- **Vänster:** prompt-rad `anon@<namn> ~ % <kommando>` som skrivs ut tecken för tecken med grön blockmarkör. Rubrik i mono 400 på tre rader där sista ordet är fet (`<b>`), 46–94 px. Två–fyra rader grå brödtext med ett nyckelord i svart. Inmatningsrad (`.inbar`): prefix i grått (`ca`), fält, svart knapp `▶ check`, hård skugga 6 px. "Or try:"-chips. En hårlinje och en live-rad med grön lampa.
- **Höger:** pixelobjektet (canvas, rutnät av celler, 1 cell kontur) ritat stort med lång skugga (2 200 px snett ned åt höger, rakt över bakgrunden). I COMMITTED är det en skärm med betygsstämpeln "A", tickern, ett verdict-ord och repots riktiga commit-graf (2×2 celler per dag, tänds kolumn för kolumn från höger). Under objektet ett terminalfönster (`.term`) med tre ringar i list-raden, rapportens rader som tänds en i taget och en knapp längst ned.
- **Längst ned i heron:** statusrad i versal mono med små lampor (vad som är live).

## Sektioner
Varje sektion är en "session": vänster en sticky räls med nummer (01, 02 …), kommandot (`anon@<namn> ~ % <b>kommando</b>`), en h2 och en kort text. Höger själva utskriften. Hårlinjer mellan allt, inga kort med rundade hörn.
1. **Why:** fyra "beats" (01–04) i rälsen, till höger en storybox med en riktig, daterad tabell (för COMMITTED: kopiorna av $GTUBE med tid, namn och CA).
2. **Check:** inbar igen och hela rapportkortet: namn och länkar, betygsobjekt, commit-graf i HTML-rutor med månader och en röd launch-markering, kontrollrader med poäng (30/30) och en Share-knapp.
3. **Today:** board med rader (betyg i färgad ruta, coin, repo, senaste commit, mcap). Samma data rullar i en remsa direkt under heron.
4. **Grading/regler:** tabell med kontroll, vad som räknas och poäng, plus fyra fakta-rutor.
5. **Token:** fyra stora siffror i `.bigstats`, köp- och X-knapp, CA-ruta som bara visas när CA:n finns.
6. **FAQ (`man <namn>`):** fäll-ut-rader med grönt + / −.
7. **Footer:** jättestor rubrik igen (sista ordet fet), knapp, finstilt rad.

## Typsnitt
- Allt: JetBrains Mono (Google Fonts) 400/500/600/700.
- Hero-rubrik 400 med fet sista rad, letter-spacing −0.055em, radavstånd 0.94. h2 500, −0.035em.
- Etiketter: 10.5–11.5 px versaler med letter-spacing 0.1–0.16em i grått.
- Pixel-text i objekten: termkits 3×5-font, och en egen 5×7-font för stora bokstäver (betyget).

## Färger
Ljust tema (termkit `paper`).
- Bakgrund `#f0e7d8` med ett svagt prick-raster, papper/ytor `#f8f3ea`
- Text `#2b2a26`, grå `#8b8474`, ljusgrå `#b3a993`, hårlinjer `#d9d0be`, linjer `#3a372f`
- Hård skugga `#d6ccb8` (knappar, fönster), lång skugga `#dcd2bf`
- Accent grön `#2f9e4f`, röd `#c9452e`
- Pixelobjekt: ram `#ece2c9`/`#faf5e8`/`#cdbf9f`/`#a39372`, skärm `#16211a`, glöd `#45e07f`
- Commit-nivåer på papper: `#e4dac7`, `#bfe0bf`, `#7cc48a`, `#2f9e4f`, `#1b6a35`

## Komponenter
- **termkit.js** (`TK`): pixel-rutnät, kontur, lång skugga, LED-text. Nya objekt läggs i `TK.OBJECTS`.
- **Prompt-rad** som skrivs ut och sedan startar resten (rader tänds, graf tänds).
- **Terminalfönster** (`.term`): list-rad med tre ringar, rader med `+` / `−` / `·` i grönt, rött eller grått.
- **Knappar:** papper med 1.5 px kant och hård skugga 3 px som flyttar sig vid hover. Primär knapp svart.
- **Lampor:** 7 px fyrkanter som blinkar i steg (inte mjukt).
- **Share-bild:** canvas 1200×675 i samma stil (objekt med skugga + rader), laddas ned och öppnar ett färdigt X-inlägg.

## Rörelse
- Markören blinkar i steg, prompten skrivs ut, rader och graf tänds i följd. Ingen mjuk easing någonstans utom remsan som rullar.
- Allt stängs av vid "reduced motion".

## Mobil
Pixelobjektet först (cirka 240 px högt, med skuggan över texten), sedan prompten utan användarnamnet, rubriken på tre rader (~50 px), brödtext, inbar (bara ▶ i knappen) och chips. Terminalfönstret med rapporten kommer under.

## Grafik
- Pfp: en commit-nod med bock byggd av hårda pixelrutor (bläck, grön bock) på sajtens papper, med samma långa diagonala skugga som sajten. Liam valde den 21 dec 2026 efter två rundor: betygsskärmen med "A" var inte passande nog, och en vit keramik-nod på klargrön botten matchade inte sajten. Grönt används bara som liten accent, aldrig som bakgrund. Den ritas i `grafik/pfp_paper.py` i COMMITTED-repot.
- Banner (pfp-objektet får aldrig synas, nedre vänstra hörnet tomt): prompt-rad och rubrik uppe till vänster, ett brett rutnät av hårda pixelrutor till höger som blir grönare åt höger, med lång skugga.
- Launch-bild (status alltid Live): rubriken på tre rader till vänster, objektet med riktig data till höger, "Live on pump.fun" med grön lampa.

## Får inte
- Bli Trench Wrapped: inga runda story-kort, ingen ultramarin, inga Unbounded-rubriker.
- Bli QED: inget vitt papper, ingen serif.
- Tappa mono: ingen sans-serif någonstans, inga rundade kort, inga mjuka skuggor.

## Används i
- TIDE ($TIDE), första sajten i stilen
- COMMITTED ($COMMITTED), december 2026: https://comitted.fun (repo buzzlightyear163/committed, källfilerna i `src/`)
