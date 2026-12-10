# Recept: RAKE

Byggd för RAKE ($RAKE, "Be the rake, not the chips."), ett LP-valv för graduerade Raydium LaunchLab-coins. Demon i `demo/` är RAKE-sajten (startsida, app med fyra verktyg och docs) med riktig live-data från Raydiums API. Om API:t inte svarar visar sajten en sparad ögonblicksbild av 40 pooler och märker den "Snapshot".

## Förebild
- Länk: ingen extern förebild. Looken kommer från Liams egen coin RAKE (sajt: https://userakevault.fun, repo: buzzlightyear163/rake).
- Vad Liam gillade: han bad att få in den i biblioteket (10 december 2026).

## Känsla
Ett kasino sett från huset: mörk spelfilt, en grön glödande horisont och en "rake" som tar sin del av varje trade. Lugn, dyr och lite farlig.

## Passar till
Valv, LP, yield, köpmotor med avgifter. Allt där coinen tjänar på att andra handlar och där det går att visa pengar som rinner in live.

## Första skärmen
En kolumn, centrerad, med en smal meny-skena till vänster på desktop.
- **Skenan (vänster, fast):** märket (en liten rake) överst, sedan ikon + ord för Board, Paper LP, IL calc, Exits och Docs. Längst ned en status-ruta i mono: "Live" eller "Snapshot" och antal pooler.
- **Rubrik:** "Be the rake, / not the chips." i Manrope 650, cirka 107 px på desktop och 48 px på mobil, tät spärrning (−0.04em), mintvit.
- **Underrubrik:** en kort mening i vitt, 32 px ("Everyone else plays. RAKE takes the fee.").
- **Brödtext:** tre rader i dämpad grön-grå om vad valvet gör.
- **Knappar:** en fylld mintgrön knapp med glöd ("Open the rake board") och en mörk knapp med tunn kant ("Paper-LP a pool").
- **Raken (signaturen):** en grön glödande horisont som en planetkant längst ned. På den står en ljus pinne per riktig graduerad pool, höjden efter poolens avgifter. Pärlor glider längs kanten (trades), och när en pärla passerar sin pools pinne klättrar en gnista upp (avgiften). En pool som dör blir kall och pinnen dras ned.
- **Siffror på filten:** tre live-siffror i rad med tunna avdelare (avgifter 24 h, volym 24 h, median-APR), stora siffror och liten enhet efter.
- **Höger kant:** en tunn scroll-räls med prickar per sektion.

## Sektioner
1. **Every trade pays the pool:** tvådelad rubrik till vänster, text till höger, sex numrerade steg i rad (Graduate, Score, Provide, Rake, Watch, Exit) och ett liggande stapeldiagram över avgiftsnivåer med antal pooler.
2. **Raking now:** svart band med de fem pooler som betalat mest som stora glödande tickers ovanpå varandra, en rubrik med en live-siffra ("$hCAT paid its LPs 610 USD in the last 24 hours.") och en topp-3-lista.
3. **RAKE is a vault and everything around it:** fyra kort med glödande abstrakta former (Rake board, Paper LP, IL calculator, Exit rules), sedan en rad "Measured now" med tre siffror.
4. **The spec:** ett ljust papper-band (`#f2f3ee`) med ett "dokument" som snett ligger på bordet, rubrik och knapp till docs.
5. **Build:** en kodrad (`await rake.deposit({ sol: 5, exit: 'default' })`), en API-länk som går att kopiera och CA-raden.
6. **Avslut:** "The rake is running." över horisonten igen, med köpknappen.
7. **Footer:** märke, nav och små rader i mono längst ned.

**App (`app.html`):** samma skena, flikar för Board, Paper LP, IL calculator och Exit rules. Board är en tät tabell med rang, pool, avgiftsnivå, avgifter, LP-avkastning, dumprisk-stapel, rake score och status-pill, och en ruta till höger som visar en vald pool.
**Docs (`docs.html`):** sidomeny och innehåll med samma typografi.

## Typsnitt
Ligger lokalt i `demo/fonts/` (woff2).
- **Rubriker och brödtext:** Manrope (variabel). Rubriker 600–650 med letter-spacing −0.025 till −0.04em. Hero cirka 107 px desktop och 48 px mobil, sektionsrubriker `clamp(1.55rem, 1.15rem + 1.3vw, 2.25rem)`.
- **Mono:** Geist Mono för status, etiketter, kod, tabellsiffror och footer.

## Färger
Mörkt tema ("felt").
- Bakgrund `#040806`, nästan svart med grön ton. Ytor `#09120d`, `#0e1b14`, `#14261c`.
- Linjer: mintvitt på låg opacitet (`#b4e6c822`, `#b4e6c83a`).
- Text `#ebf3ee`, dämpad `#a3b8ac`, svag `#6f8579`.
- Accent grön `#34e08a`, ljus `#9af5c4`, het glöd `#5dffa8`, varm `#22b07a`. Röd `#ff7a8f` bara för fara.
- Filten (horisontens yta): mjuk grågrön `#0b3a24` som blir ljusare mot kanten.
- Papper-bandet: `#f2f3ee` med text `#0f1612`.

## Komponenter
- **Raken:** canvas-fältet med pinnar, pärlor och gnistor ovanpå en glödande horisont. Det bär hela looken och återkommer i avslutet.
- **Status-ruta:** prick + "Live" eller "Snapshot" + antal pooler, i mono.
- **Knappar:** fylld grön med glöd för huvudvalet, mörk med tunn kant för resten. Rundade hörn.
- **Stat-rad:** stor siffra, liten enhet, en rad förklaring under, tunna lodräta avdelare.
- **Glödande former:** abstrakta neongröna former på svart som bild i korten.
- **Dumprisk-stapel och rake score:** små staplar och siffror i tabellen, grönt när det är lugnt och rött när det är dags att gå ut.
- **Papper-dokumentet:** ett ljust spec-papper med skugga som bryter av allt mörkt.

## Rörelse
- Raken rör sig hela tiden: pärlor glider, gnistor klättrar, pinnar växer och krymper med datan. Horisonten tonar upp vid laddning.
- Boarden uppdateras varje minut. Siffrorna räknas upp.
- Scroll-rälsen till höger fylls när man scrollar.
- Allt stillnar vid "reduced motion".

## Mobil
Skenan blir en topprad med märket, status-pillen och en meny-knapp. Rubriken på två rader, underrubriken, brödtexten och de två knapparna sida vid sida. Horisonten med pinnarna och de tre siffrorna syns direkt under, på första skärmen.

## Grafik
- **Pfp:** raken (skaft uppåt och tänder nedåt) i vitt med grön neonkant, på en grön skiva mot svart.
- **Banner:** mörk botten, rubriken uppe till höger och en mono-rad under, horisonten med pinnarna längs högra delen av botten. Märket syns inte och nedre vänstra hörnet är tomt.
- **Launch-bild:** "Live"-pill uppe till vänster, märke + RAKE uppe till höger, rubriken centrerad, en mening, horisonten med pinnarna och tre siffror på filten.

## Får inte
- Bli en terminal med tabeller överst och en prick-våg. Det är ORGANIC, som också är mörkgrön med mint.
- Få glasrutor med ljuskanter eller en petrol- eller aqua-ton. Det är Petrol Glass, som också har en glödande horisont.
- Tappa raken. Utan pinnarna på horisonten är looken bara en mörkgrön sajt.
- Bli ljus. Ljust finns bara i papper-bandet.
- Byta grönt mot en annan accent. Rött används bara för risk.

## Grund
Koden bygger på nattnat-mallen (premium-tech) med ett eget tema ("felt"). CSS och JS är inbakade i varje HTML-fil. En ny coin i den här looken utgår från `demo/` här, inte från premium-tech-skillen.

## Används i
- RAKE ($RAKE), Raydium LaunchLab, december 2026
