# Recept: Red Packet

Byggd för FIREGOAT ($FIREGOAT, "Red envelopes until the Fire Goat."), en tax-token på Flap (BNB Chain) vars skatt fyller en pott med röda kuvert: 8 holders varje dag kl. 20:00 Pekingtid och 88 holders på nyårsafton (5 feb 2027). Demon i `demo/` är FIREGOAT-sajten (startsida, Draws med verifiering och "Am I in?", Docs). Den läser live-data från FIREGOATs Supabase-projekt, så före launch visar den läget "Before launch".

## Förebild
- Länk: ingen extern förebild. Looken är RAKE-stommen (`looks/rake/`) i ett eget BNB-tema.
- Vad Liam gillade: briefen bad om RAKE-stommen i ett nytt BNB-tema och att den sparas som en look för nästa BNB-coin (december 2026).

## Känsla
BNB-natt med guld och kuvert-rött: en glödande guldhorisont där varje dag är en pinne, och längst bort en röd pinne som växer mot en enda natt. Festligt men dyrt, inte kitschigt.

## Passar till
BNB-coins, utbetalning till holders, nedräkning mot ett datum, lotteri och dragningar, allt där en pott växer och betalas ut på bestämda tider.

## Första skärmen
Samma layout som RAKE: smal meny-skena till vänster, centrerad rubrik, horisonten längst ned och tre live-siffror på planetytan.
- **Skenan:** märket (ett rött kuvert med guldflik och sigill) överst, sedan Pot, Draws, Winners, Docs. Längst ned en mono-ruta med nedräkningen: stort guldtal (dagar), "days to 丁未" och en klocka hh:mm:ss.
- **Liten pill över rubriken:** "Built on BNB Chain · launched on Flap" i mono med en glödande guldprick. Det är hela BNB-markeringen; ingen Binance- eller BNB-logga.
- **Rubrik:** "Red envelopes" i vitt och "until the Fire Goat." i guldgradient (#FFE9A3 → #FCD535 → #F0B90B → #C48A00) som andra rad. Manrope 650, samma storlek som RAKE. På mobil bryts guldraden efter "the".
- **Underrubrik** (vit, 32 px) och tre rader dämpad brödtext.
- **Knappar:** fylld guld "Buy $FIREGOAT" och mörk med tunn guldkant "See today's envelope".
- **Horisonten (signaturen):** guld som glöder i stället för grönt. En pinne per dag från launch till nyårsafton. Dagar som betalats är guldpinnar (höjd efter utbetalt BNB), dagens pinne lyser starkast med etiketten "Today · 8 holders", dagar som återstår är små glöd längs kanten (de räknar ned), och längst till höger står en röd pinne för nyårspotten med etiketten "除夕 88 holders". Trades är pärlor som glider in i dagens pinne; hälften av varje pärla fortsätter i rött längs kanten till den röda pinnen.
- **Siffror:** pott nu, utbetalt totalt och nyårspotten (i ljusrött).

## Sektioner
1. **Every trade fills the pot:** tvådelad rubrik och text, sex steg (Trade, Fill, Split, Draw, Pay, 除夕) och en figur med staplar per dag (guld) och legend för det som sparas till nyår (rött).
2. **Next envelope:** svart band med en jättestor nedräkning hh:mm:ss, potten och tiden i Peking och lokalt, och listan med förra kuvertets vinnare (största andelen märkt LUCKIEST).
3. **Kort:** fyra glödande kort (Draws, Am I in?, Winners, 除夕 pot), guld och ett i rött.
4. **Measured now:** antal öppnade kuvert, antal betalda andelar, största andelen.
5. **Reglerna på papper:** ljust band med en ring av 8 andelar, rubrik "Picked by the chain, paid like a lucky packet" och fyra regel-siffror (skatt, till potten, varje dag, 除夕).
6. **Verify:** kodraden `seed = hash(first block ≥ 20:00 Beijing)`, payout-walleten med kopiera-knapp och CA-ruta (döljs tills CA finns).
7. **Avslut:** horisonten igen och "The Fire Goat arrives in N days." med N i guld.
8. **Footer.**

**Draws (`draws.html`):** fyra siffror överst, tabell över alla dragningar (plus de tre nästa), en sidopanel med vald dragning (seed-block, hash, vinnare med tx-länkar), "Verify in my browser" som kör om dragningen med motorns egna funktioner, och "Am I in?" som läser saldot live.
**Docs (`docs.html`):** sidomeny, prosa, tabeller och kodblock i samma typografi.

## Typsnitt
Lokala i `demo/fonts/`.
- **Rubriker och brödtext:** Manrope (som RAKE).
- **Mono:** Geist Mono för skenan, etiketter och kod.
- **Kinesiska tecken:** systemets typsnitt via `--f-zh` (PingFang SC, Microsoft YaHei, Noto Sans SC).

## Färger
Mörkt tema "packet" (`html[data-theme=packet]`).
- Bakgrund `#0B0E11`, ytor `#14181D`, `#1E2329`, `#2B3139`.
- Linjer: guld på låg opacitet (`#F0D48A1C`, `#F0D48A36`).
- Text `#F3F1EC`, dämpad `#B4B7BD`, svag `#7D838D`.
- Accent BNB-guld `#F0B90B`, ljus `#FCD535`, het `#FFE38A`.
- Kuvert-rött `#D7261E`, ljust `#FF4A3A`, används för nyår och vinnarnas "Next".
- Papper-bandet `#F5F0E6` med text `#181A20`.
- Inget grönt någonstans.

## Komponenter
- **Horisonten:** `FG.field` i `assets/fg.js` ovanpå `NN.horizon`. Två fält: ett guld och ett rött, båda med `mix-blend-mode: screen`. Tar `opt.range`, `opt.ember` och `opt.window` för banner och launch-bild.
- **Nedräkningen i skenan** och den stora klockan i det svarta bandet.
- **Kort-motiv:** `orbit`, `bodies`, `packet` (nytt: ett kuvert med sigill och mynt som stiger) och `core` i rött, renderade med en mörkare guldramp och gain 0,5 så att texten går att läsa.
- **Vinnarlistan:** nummer, adress, belopp, tx-länk; största andelen får en guld-badge.
- **Statusar:** Paid (guld), Paying (pulserande), Rolled over (grå), Next (pulserande rött).

## Rörelse
- Horisonten pulserar: dagens pinne andas, pärlor glider in, gnistor klättrar, och då och då droppar skatten in med fyra gnistor i rad. Glöden för kommande dagar blinkar svagt.
- Siffrorna räknas upp och följer sedan datan mjukt.
- Allt stillnar vid "reduced motion".

## Mobil
Skenan blir en topprad med kuvertet, en pill "51 days to 丁未" och menyknappen. Rubriken på tre rader, knapparna sida vid sida, horisonten sänks (`data-rim` .8) och pinnarna kapas till 64 px så att de inte krockar med knapparna. Etiketten "Today" döljs, den röda "除夕"-etiketten syns.

## Grafik
- **Pfp:** ett rött lackat kuvert med guldsigill och 福, glansigt i 3D, på nästan svart med guldglöd (`grafik/pfp.png`). Renderad i Python från höjdfält (`ceramic.py`/`pfp.py` i FIREGOAT-repot).
- **Banner:** mörk botten, rubriken uppe till höger, en mono-rad under, guldhorisonten med dagarnas glöd och den röda nyårspinnen längs högra delen. Planeten är förskjuten åt höger så att nedre vänstra hörnet är tomt, och pfp-motivet syns inte.
- **Launch-bild:** "Live · $FIREGOAT on Flap"-pill uppe till vänster, märke + FIREGOAT uppe till höger, rubriken centrerad, en mening, horisonten och tre fakta (8 holders, BNB, 88 holders) i stället för påhittade belopp.

## Får inte
- Bli grön eller likna RAKE i färg. Stommen är densamma, temat är helt eget.
- Använda Binance- eller BNB-loggan. Färgerna och pillen "Built on BNB Chain" räcker.
- Tappa den röda pinnen. Den är det som gör det till en nedräkning.
- Visa påhittade belopp som riktiga. Före launch står siffrorna på 0.

## Grund
RAKE-looken (nattnat-motorn) med temat "packet". CSS ligger i `assets/base.css` (RAKE-ramen) och `assets/fg.css` (temat och FIREGOAT-komponenterna). Motorn ligger i `assets/nn.js` med temat och motivet `packet` tillagda. `assets/fg.js` har datan, nedräkningen och horisonten. Byt `FGC` (datakälla), texter och datum för en ny coin.

## Används i
- FIREGOAT ($FIREGOAT), Flap på BNB Chain, december 2026
