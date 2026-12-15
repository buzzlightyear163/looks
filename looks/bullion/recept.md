# Recept: Bullion

Byggd för MAG7 ($MAG7, "The meme that buys the Magnificent 7."), en tax-token på Flap (BNB Chain) vars skatt på 3 % går till 100 % till en Flap Stocks-vault som köper tokeniserade Apple, Microsoft, Alphabet, NVIDIA, Tesla och QQQ. Demon är MAG7-sajten med `?demo` (exempeldata, märkt). Koden ligger i repot `mag7`.

## Förebild
- Länk: ingen extern förebild. Ny look, gjord för att inte likna Red Packet fast den också är BNB-guld.
- Vad Liam gillade: valde att bygga på previewn av första skärmen (december 2026).

## Känsla
En fondfaktura i guld på natten: varmt svart, BNB-guld, serif-rubriker som i finanspress och glasrör som fylls med guld när vaulten köper.

## Passar till
BNB, valv, aktier, köpmotor, korg, utdelning: allt där en pott byggs upp i flera tillgångar och ska synas live.

## Första skärmen
Två kolumner.
- **Vänster:** liten mono-pill "A stocks vault on BNB Chain" med guldprick, rubrik i två rader ("The meme that buys" vit, "the Magnificent 7." i kursiv guldgradient), en mening med fetade aktienamn, fylld guldknapp och mörk knapp med guldkant, tre fakta under en hårlinje (100 %, 6, 1).
- **Höger (signaturen):** vault-kortet. Rubrik "The vault" med adress, taggar (Before launch / Live), tre siffror i mono (I korgen, Per 1M, Väntar), sex glasrör som fylls med guld efter värdet i varje tillgång, och de två senaste köpen. QQQ-röret är champagne i stället för guld och har en asterisk.
- **Under:** en aktieremsa som rullar (ticker, pris, innehav).

## Sektioner
1. **How it works:** fyra steg i rad med hårlinjer (Trade, Budget, Fill, Claim).
2. **Portfolio:** tabell med chip per ticker, innehav, pris, värde, viktstapel och väntande BNB, fot med summan.
3. **Why QQQ:** text till vänster, sju piller till höger där AMZN och META är streckade "via QQQ" med en klammer under.
4. **Buys:** logg över köp med BscScan-länkar.
5. **Claim:** anslut wallet eller klistra in adress, claimbart, korg i walleten, delar per aktie, knapparna Claim och Unwrap.
6. **Measured now:** ljust pappersband med fyra stora siffror i serif.
7. **Avslut:** sju små guldstaplar som bildar loggan och "Hold the meme. Claim the seven."
8. **Footer** med juridisk rad om bStocks.

## Typsnitt
- **Rubriker:** Newsreader 500, kursiv 470 för guldraden.
- **UI och brödtext:** Schibsted Grotesk.
- **Siffror och etiketter:** JetBrains Mono.

## Färger
- Bakgrund `#0B0A08`, ytor `#15120D`, `#1B1711`.
- Linjer guld på låg opacitet (`rgba(240,185,11,.13)` och `.26`).
- Text `#F5F1E8`, dämpad `#ADA694`, svag `#6F6A5E`.
- Guld `#F0B90B`, ljus `#FCD535`, het `#FFE7A0`, mörk `#B98700`.
- Papper `#F4EEE1` med text `#15120C`.
- Inget rött, ingen grön accent (bara små upp/ned-färger om det behövs).

## Komponenter
- **Glasrören:** rundad topp, ljuskant till vänster, mätstreck till höger, guldvätska med cylinder-skuggning och en våg i toppen. Fyllnaden är värdet relativt den största tillgången (max 80 %).
- **Guld-droppen:** faller ned i ett rör när dess innehav ökar mellan två läsningar.
- **Chips:** rundade guldbrickor med tickern i mono.
- **Sju hårlinjer** i bakgrunden (fixed) som tyst motiv.

## Rörelse
Vågor i rören, bubblor som stiger, droppar vid nya köp, aktieremsan rullar, pricken pulserar. Allt stillnar vid "reduced motion".

## Mobil
Rubriken i tre rader ("The meme that / buys the / Magnificent 7."), knapparna sida vid sida, faktaraden göms, vault-kortet direkt under med sex rör på 210 px höjd. Menyn blir en knapp med en rullgardin.

## Grafik
- **Pfp:** sju avrundade staplar som bildar ett M, i glansigt fasat guld på nästan svart med guldglöd (`grafik/pfp.png`). Renderad i Python från en höjdkarta (`tools/pfp.py` i mag7-arbetsmappen). Varianter: svart keramik på BNB-guld och guld på papper.
- **Banner:** rubriken uppe till vänster, en mono-rad under, sex guldrör till höger. Nedre vänstra hörnet tomt, pfp-motivet syns inte.
- **Launch-bild:** "Live · $MAG7 on Flap" uppe till vänster, märke till höger, rubriken centrerad, en mening, sex rör och tre fakta längst ned, inga påhittade belopp.

## Får inte
- Bli Red Packet: ingen horisont, inget rött, ingen centrerad rubrik över en planet.
- Använda Binance-, BNB- eller bolagsloggor. Tickers i mono räcker.
- Visa exempeldata som riktig. Före launch står allt på 0, och `?demo` är märkt "Example data".

## Används i
- MAG7 ($MAG7), Flap Stocks-vault på BNB Chain, december 2026
