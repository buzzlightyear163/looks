# Recept: Trench Wrapped

Byggd för WRAPPED ($WRAPPED, "Your year in the trenches."), en wallet-recap på Raydium LaunchLab: man klistrar in en publik Solana-adress och får sitt 2026 som tio story-kort. Demon i `demo/` är WRAPPED-sajten med riktig live-data. Den läser walleten direkt från en publik Solana-RPC (quick mode, de senaste 1 000 transaktionerna). Hela året kräver en Helius-nyckel och finns bara på den riktiga sajten, trenchwrapped2026.fun.

## Förebild
- Länk: ingen extern förebild. Looken kommer från Liams egen coin WRAPPED (sajt: https://trenchwrapped2026.fun, repo: buzzlightyear163/wrapped).
- Vad Liam gillade (med hans egna ord): "den gillar jag" (9 december 2026, när han bad att få in den i biblioteket).

## Känsla
Ett Spotify Wrapped för trenchers, tryckt på papper: krämvit botten, svart text, en ultramarin accent och korten som huvudsak. Lugnt och redaktionellt, inte en terminal.

## Passar till
Checker, wallet-recap, verktyg. Allt där användaren klistrar in något (wallet, CA) och får tillbaka ett resultat som är gjort för att postas på X.

## Första skärmen
Två kolumner på desktop (text till vänster, story-spelaren 410 px till höger), en kolumn på mobil.
- **Header (fast, 60 px):** märket (ett litet kort med stapeldiagram) och ordet WRAPPED i Unbounded 600 med spärrning .08em. Fem länkar i brödtext, sedan till höger en mono-räknare ("23 days left in 2026") och en ultramarin knapp "Buy $WRAPPED".
- **Kick-rad i mono:** "Memecoins in 2026 −48.4% / How did you do?" där siffran är röd. En marknadssiffra med källa (länkad längre ned på sidan) som krok.
- **Rubrik:** två rader, "Your year in" i svart och "the trenches." i ultramarin (`<em>`).
- **Brödtext:** en mening om vad man får, 18 px.
- **Inmatningsrutan:** stor ruta med mono-placeholder "Paste a public Solana wallet address" och knappen "Wrap my 2026" i ultramarin.
- **Trygghetsrad:** sköldikon och "Public address only. WRAPPED never asks for a seed phrase, a private key or a wallet connection".
- **Rad under:** "No wallet handy? Play the example wrap" som chip, och en status-lampa till höger (Live · full year / Quick mode).
- **Höger:** story-spelaren. Ett 9:16-kort i ultramarin med två kort bakom (svart och papper) som en lätt förskjuten hög. Överst tio segment som fylls som i Instagram stories, tryck vänster eller höger för att bläddra. Under kortet: "Example wrap · demo data" och "1 / 10".
- **Under hero:** "Your deck · 10 cards" med tio numrerade rutor i rad (01 Trades … 10 Trader type) och "Story 9:16 · Square 1:1" till höger.

## Sektioner
1. **The deck** (`#cards`): alla tio kort som rutnät, man klickar för att spela.
2. **Your 2026, itemized** (`#yours`, dold tills en wallet har lästs): siffrorna bakom korten som tabell, nedladdning av korten som PNG (1080 × 1920 och 1080 × 1080), Share på mobil och en delbar länk `?w=ADRESS`.
3. **How it works** (`#how`): "Three steps. No keys." Tre steg med nummer.
4. **Token-sektionen** (`#token`): $TICKER, CA-rutan med kopiera, köpknapp, plattform och hur avgifterna används (procent per rad).
5. **Footer:** märke, länkar och en risk-rad i liten text.

**Docs (`docs.html`):** sidomeny till vänster, innehåll till höger: How it works, What each card means, Fees, FAQ, Risks och Disclaimer.

## Typsnitt
Alla tre ligger lokalt i `demo/fonts/` (woff2).
- **Rubriker:** Unbounded 600, letter-spacing −0.035em. Hero `clamp(40px, 5.5vw, 78px)` med radhöjd .98, sektionsrubriker `clamp(28px, 3.2vw, 40px)`. Stora siffror på korten är också Unbounded.
- **Brödtext:** Hanken Grotesk 400/500, 13,5–18 px.
- **Mono:** Spline Sans Mono för kick-raden, placeholder, etiketter, räknare och kortens små rader. Ofta versaler med lite spärrning.

## Färger
Ljust tema ("paper").
- Bakgrund `#F1ECE2`, ytor `#FAF7F0` och `#E9E2D4`
- Linjer `#D8CEBD` och `#C2B49D`
- Text `#100E0B`, sedan `#3B352C`, `#6E6556`, svag `#A39886`
- Accent ultramarin `#2B36F0` (hover `#4049FF`), ljus accent `rgba(43,54,240,.10)`
- Upp `#0F7A50`, ned `#CF2E3E`
- Korten har tre toner: ultramarin med krämvit text, svart (`#100E0B`) med krämvit text, och papper (`#FAF7F0`) med svart text.

## Komponenter
- **Story-kortet:** allt i `cqw`-enheter, så samma kort ritas i vilken bredd som helst och exporteras skarpt i 1080 px. Överst märke + "WRAPPED" och årtal, en liten etikett i mono ("YOUR 2026 · TRADES"), en jättesiffra i Unbounded, en mening med fetade nyckelord, sedan ett litet diagram eller en tabell, och en fot med "Example wallet" och "$WRAPPED".
- **Kortens diagram:** månadsstaplar med en vit topp, rutnät av kvadrater (rugs), staplade avgiftsstaplar, horisontella staplar för trader-typ. Alla platta, inga skuggor.
- **Story-spelaren:** segment-rad överst, tryckzoner vänster och höger, helskärm, nedladdning och Share.
- **Inmatningsrutan:** stor ruta med tunn kant, mono-placeholder och knapp inuti. Klistrar man in något som liknar en privat nyckel eller seed phrase raderas det direkt.
- **Status-lampa:** prick + mono-text, "Live · full year" eller "Quick mode".
- **Chips:** rundade, tunn kant, mono-text.
- **CA- och köpruta:** i token-sektionen, med kopiera-knapp och köplänk till coinens sida.

## Rörelse
- Story-segmenten fylls (`@keyframes seg`) och kortet byts automatiskt, som en story.
- Korten bakom ligger förskjutna (26 och 48 px) och skalade (.95 och .9).
- Siffror räknas upp när en wallet har lästs. Hover: knappar blir ljusare, inga studsar.

## Mobil
En kolumn. Headern visar bara märket och köpknappen. Kick-raden, rubriken på två rader, brödtexten och inmatningsrutan med knappen under fältet i full bredd. Trygghetsraden och "Play the example wrap" följer, och story-kortet kommer direkt under och syns redan vid första scroll. Korten sparas som 9:16 för stories.

## Grafik
- **Pfp:** märket (kort med stapeldiagram) i krämvitt med svart skugga på ultramarin botten, inget annat.
- **Banner:** krämvit botten. "WRAPPED" och rubriken "Your year in the trenches." uppe till vänster, en mono-rad under, och fyra story-kort i rad till höger (blått, svart, svart, blått). Märket syns inte och nedre vänstra hörnet är tomt.
- **Launch-bild:** märke + WRAPPED, rubriken, en mening, ett story-kort med hög bakom till höger och "Live · $WRAPPED on Raydium LaunchLab" längst ned med grön prick.
- **Og-bild:** samma uppställning som launch-bilden i 1200 × 630.

## Får inte
- Bli mörk. Looken är papper och bläck. Mörka ytor finns bara på enskilda kort.
- Byta ultramarin mot en annan accent eller lägga till en andra accentfärg (grön och röd används bara för upp och ned).
- Gå över till glas, gradienter, glöd eller prick-vågor. Det är ORGANIC:s eller Kroms värld.
- Gömma produkten. Story-kortet ska synas på första skärmen.
- Be om wallet-anslutning eller signering. Löftet "public address only" är en del av looken.

## Grund
Koden bygger på labkit-motorn (layout "feed") med ett eget tema ("paper") och ett eget typsnitts-set ("unbounded"). En ny coin i den här looken utgår från `demo/` här, inte från labkit-skillen.

## Används i
- WRAPPED ($WRAPPED), Raydium LaunchLab, december 2026
