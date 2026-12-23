# Recept: Flatpress

Byggd för FLATPRESS ($FLAT, "Every fee flattens the supply."), en påhittad demo-coin. Creator fees köper coins och pressen bränner dem. Demon i `demo/` är en statisk sajt utan byggsteg: HTML, CSS och three.js från jsDelivr.

## Förebild
- Länkar: https://buildgent.fun, https://mineai.fun, https://edgedesk.fun, https://usehashed.fun, https://rollpairball.fun (alla av deven ci4aga).
- Vad Liam gillade: "kolla hur sjukt cleana dessa är som han gör", "vill bygga liknande sidor som han gör" (december 2026). Han godkände första skärmen den 23 december.
- Det som är taget är receptet: ett stort 3D-objekt som förklarar idén, en stark färg, kort jättestor rubrik och något att leka med direkt. Objekt, färg, typsnitt, namn och texter är egna.

## Känsla
En leksaksfabrik i en enda färg: tung, glad och tydlig. Du fattar coinen innan du har läst något.

## Passar till
Burn, köpmotor, utbetalning, launchpad. Allt där mekaniken kan bli en maskin som gör något med en coin.

## Första skärmen
- **Header:** märke + Flatpress, länkar, CA med Copy och mörk Buy-knapp.
- **Vänster:** rubrik på tre rader, en mening och fältet `$TICKER` med knappen "Press it".
- **Höger och hela nederkanten:** 3D-pressen på ett rullande band som går genom hela skärmen. Tjocka coins åker in från vänster, plattas till och åker ut till höger.
- **Nere till höger:** räknare för coins som plattats sedan besökaren kom.

## Sektioner
1. **Thick in. Flat out.** (gräddvit): tre steg med en 3D-bild vardera.
2. **Put any coin under the press.** (gul, live-data): klistra in en Solana-adress. Volym, värde och pris hämtas från DexScreener (reserv: `/api/proxy`), och ett 3D-mynt visar hur tjockt utbudet skulle vara. Reglage för fee och tid.
3. **Every press leaves a receipt.** (mörk): tre stora siffror och en logg. Tickers som besökaren pressar hamnar också där. Siffrorna är exempel.
4. **Get it while it's thick.** (tomat): CA-ruta, köpknappar, tre steg och en trave platta coins.
5. **Questions, pressed flat** (gul): fyra frågor. Rutan bredvid plattas till när svaret öppnas.
6. **Footer** (mörk): namnet utdraget i full bredd.

**Docs (`docs.html`):** gul sidomeny, gräddvit sida, sex avsnitt.

## Typsnitt
Archivo (variabel, bredd 62–125) till allt.
- Rubriker: 760, bredd 104 %, spärrning -0.045em, radhöjd 0.94. Hero 44–104 px.
- Logga och siffror: bredd 112 %.
- Brödtext: 500, 17–20 px.

## Färger
Ett fast tema. En färg per sektion, ut till kanterna.
- Tomat `#FF5631` (huvudfärg), pressen `#F8431D`, djup `#C92C0C`
- Smörgul `#FFD550`, mynten `#FFC52E`
- Gräddvit `#FFF6E9`
- Bläck `#2A0802` (text och mörk sektion)

## Komponenter
- **world.js:** alla 3D-delar: `stage`, `coin`, `belt`, `press`, `gauge`. Återanvänds på sajten och i grafiken.
- **press.js:** pressens cykel (vänta, smäll, håll, lyft, bandet flyttas).
- **lab.js:** live-data och myntet som blir tunnare.
- **Stillbild:** `poster.webp` visas i heron om webbläsaren saknar 3D. Coin-testaren fungerar ändå.

## Rörelse
Pressen slår av sig själv ungefär var tredje sekund, eller direkt när någon trycker. Vid smällen trycks ordet "flattens" ihop, visaren går till rött och smulor flyger. Allt står still för den som har valt mindre rörelse, men knappen fungerar.

## Mobil
Rubrik, mening och ticker-fält överst, pressen i nedre halvan med namnskylten mitt i bild. Headern visar märke, Copy och Buy. Under 820 px flyttas kameran, inte objektet.

## Grafik
`kalla/grafik.html` ritar allt (öppna via en lokal server med `#pfp`, `#banner`, `#launch`, `#og`, `#poster`, `#steps` eller `#stack`).
- **Pfp:** ett tjockt gult mynt som kläms mellan pressens två plattor, på tomat.
- **Banner:** gul botten med rubriken och en jättestor tryckmätare till höger. Varken press eller mynt syns, och nedre vänstra hörnet är tomt.
- **Launch-bild:** första skärmen mitt i smällen, med "Live on pump.fun".

## Får inte
- Få fler färger i 3D-världen. Bara myntet får sticka ut.
- Bli en panel med siffror i heron. Objektet är heron.
- Återanvända pressen till en coin som inte pressar något. Byt maskin efter mekaniken och behåll receptet.
- Använda något från ci4agas sajter: robot, gruva, pixeldator, torn eller numrerade bollar.

## Används i
- FLATPRESS ($FLAT), demo-coin, december 2026
