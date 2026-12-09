# Recept: ORGANIC

Första looken i biblioteket. Byggd för ORGANIC ($ORGANIC, "Only buys real buyers."), en köpmotor på pump.fun som läser Jupiters organic score. Demon i `demo/` är ORGANIC-sajten med riktig live-data, hämtad från ORGANIC-sajtens API.

## Förebild
- Länk: ingen. Förebilden var en skärmdump av en mörk terminal-sajt som Liam skickade, med stor siffra i rubriken, en scan-ruta till höger och en prick-våg längst ned.
- Vad Liam gillade: att den ser ut som en riktig produkt, lugn och mörk, med en enda accentfärg och data som rör sig.

## Känsla
En tyst trading-terminal i skogen på natten: mörk skogsgrön botten, en mintgrön accent, och siffror som räknas live.

## Passar till
Köpmotor, scanner, checker. Allt där en coin bygger på data som går att visa live (score, volym, köp, holders).

## Första skärmen
Två kolumner på desktop, en på mobil.
- **Header:** lövmärke + ORDET i Geist 600, enkel nav med en mint understreckad aktiv länk, X-knapp, en "Live"-pill med UTC-klocka i mono och en mintgrön köpknapp.
- **Vänster:** litet märke, rubrik där första ordet eller siffran är mint (`<em>`), t.ex. "98.1% of new-coin volume is bots." Siffran byts live. Under den två rader brödtext (första med ett fetat nyckelord), sedan CA-rutan (kopiera med ett klick), en scan-pill med live-räknare, ett sökfält för CA med kedjeväljare och en mint SCAN-knapp, och tre stora siffror med tunna avdelare.
- **Höger:** "scan-fönstret", en mörk panel med flikar (Live tape / Leaderboard / Buy log). Överst ett ledar-kort med coinens namn, chips med bocksymboler och en ring som visar score 0–100. Under det ett diagram med live-trades som prickar på en tidslinje, och en lista med de senaste köpen och säljen.
- **Bakgrund:** hörnramar och plus-tecken runt hero, ett svagt prick-rutnät och en prick-våg i perspektiv längs botten (canvas, cirka 30 fps).

## Sektioner
Varje sektion har en mono-rad överst: `01  Live table  ———————  Updates every 20 s`.
1. **Live table:** rubrik i två delar (andra delen grå eller mint), tabell med rangnummer, coin, en organic-stapel, volym, ålder, score och en status-pill (Buys next / Passes / Fails: volume).
2. **The rule:** text + en stor räknare till vänster, en lista med regelns steg till höger där varje rad visar hur många som klarar steget (en tratt i siffror), och en "Check any coin"-ruta.
3. **Buy log:** tabell med tid, coin, belopp, holders och transaktionslänk. Kommande rundor visas som "Scheduled".
4. **How it works:** fyra steg i ett rutnät med tunna linjer, numrerade 01–04 i mono.
5. **What this doesn't do:** en ärlig lista med punkter, och en länk till docs.
6. **Band:** stor tvådelad rubrik ("Hold $ORGANIC. / Get the coins real people buy."), en mening och köpknappen.
7. **Footer:** märke, nav, "Data from Jupiter. Not financial advice."

**Docs (`docs.html`):** sidomeny med numrerade sektioner till vänster (aktiv sektion markeras), innehåll till höger med fakta-kort, tabeller med bocksymboler, en notis-ruta med mint vänsterkant, numrerade steg och FAQ som fäll-ut-rader.

## Typsnitt
- Rubriker: Geist 600, tight (letter-spacing −0.042em). Hero 59 px desktop, 54 px under 1100 px, `clamp(36px, 10.4vw, 44px)` på mobil.
- Brödtext: Geist 400, 16–19,5 px, radavstånd cirka 1,3.
- Mono: Geist Mono 400/500 för etiketter, klocka, siffror i tabeller, chips och sektionsrader. Ofta versaler med letter-spacing 0,08–0,16em.

## Färger
Mörkt tema.
- Bakgrund mörk skogsgrön `#06140e`, ytor `#091a12`, `#0c2017`, `#11291e`, `#183326` (tidigare nästan svart `#050909`, bytt 9 dec 2026)
- Linjer `rgba(220,240,228,.07)` och `.11`, mint-linje `rgba(160,235,163,.26)`
- Text `#edf3ef`, sedan 72 %, 48 % och 24 % opacitet
- Accent mint `#a0eba3`, djup grön `#1E7A4C` för små detaljer
- Märket: tvåfärgat löv, vänster `#4b7a58 → #2a4633`, höger `#c2f7c3 → #6cc77e`

## Komponenter
- **Live-pill:** grön prick med puls + klocka i mono.
- **Score-ring:** SVG-cirkel med mint båge och siffran i mono i mitten.
- **Chips:** små rutor med bocksymbol, mono-text.
- **CA-ruta:** mono-text med kopiera-knapp som visar "Copied".
- **Knappar:** mint fylld knapp med pil ↗ och en svag glöd. Sekundära knappar är tunna konturer.
- **Delningskort:** "Share"-länk på rader som öppnar X med en färdig text och ett eget OG-kort.

## Rörelse
- Prick-vågen rör sig långsamt hela tiden och stängs av vid "reduced motion".
- Siffror räknas upp när de laddas. Klockan tickar varje sekund.
- Live-trades glider in i listan och prickar läggs till på tidslinjen.
- Hover: konturer blir mint, ingen studs.

## Mobil
En kolumn: rubrik med siffran först, brödtexten, CA-sökfältet i full bredd och de tre siffrorna i en rad. Scan-fönstret kommer direkt under och syns redan vid första scroll. Live-pillen döljs under 440 px så att köpknappen får plats. "Live table" visar score och organic-stapel på en rad per coin.

## Grafik
- **Pfp:** tvåfärgat löv på mörkgrön bakgrund (`#0a1c13`), inget annat.
- **Banner:** hörnramar och en enda centrerad rad, ingen lövsymbol. Nedre vänstra hörnet är tomt.
- **Launch-bild:** ordet ORGANIC stort med löv, status Live.
- Teaser-kort (1200 × 675): stor mint siffra eller tratt-lista, mono-fot med källa och tid, prick-vågen längs botten.

## Får inte
- Byta mint mot en annan accent eller lägga till en andra accentfärg.
- Gå tillbaka till svart bakgrund, ljus bakgrund, gradient-knappar, glas-effekter eller stora illustrationer.
- Ta bort live-datan. Looken bygger på att något faktiskt rör sig och räknas.
- Gå över till rundade "app-kort" med skuggor. Allt ska vara tunna linjer och platta ytor.

## Används i
- ORGANIC ($ORGANIC), december 2026
