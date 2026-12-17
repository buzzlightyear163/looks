# Recept: Cosign

Byggd för COSIGN ($COSIGN, "The dev can't spend the fees alone"), en påhittad demo-coin. Creator fees ligger i ett valv på kedjan, och ett uttag kräver devens förfrågan, 24 timmar i offentlighet och 3 av de 5 största holders. Demon i `demo/` är en React-sajt (Vite + Tailwind). Källkoden ligger i `kalla/`.

## Förebild
- Länk: https://enshrinc.com (Liams klon ligger i `C:\Clonade hemsidor\enshrinc`).
- Vad Liam gillade: han bad att få in klonen i biblioteket (14 december 2026) och godkände första skärmen med COSIGN (17 december).
- Det som är taget är känslan: vit sida med prickigt rutnät, plus-kors i linjerna, Syne-rubriker, lila räfflat glas och ett app-fönster som hero. Namn, texter, märke och produkt är egna. Inget från enshrinc (namn, logga, "Verified by"-märken, texter) får användas.

## Känsla
Ett ritbord för en seriös produkt: ljust, luftigt och exakt, med ett stråk av lila glas som ger djup. Tekniskt men lugnt, som ett säkerhetsföretag som vet vad det gör.

## Passar till
Valv, säkerhet, multisig, plånbok, infrastruktur. Allt där coinen säljer på regler och trygghet och där produkten kan visas som ett app-fönster.

## Första skärmen
- **Header (fast):** dubbel bock + ordet "Cosign" i Syne 600, nav (The vault, How it works, Why co-sign, Signers, Spend rules, Security, Holders, FAQ), X och en lila "Buy $COSIGN"-knapp.
- **Mitten, centrerat:** pill med pulserande lila prick ("Live on Solana · every withdrawal co-signed by holders", kortare på mobil), rubrik i Syne 600 (40/50/60 px), en mening om mekaniken, två knappar (lila Buy, ljus "Read the docs") och CA-pillen med Copy.
- **App-fönstret (live-data):** grå ram med vit skärm. Vänster: låsta fees (184.62 SOL) med värde i USD från live SOL-pris, och en trappkurva över 14 dagar. Höger: uttagsförfrågningar med signatur-prickar (öppen, släppt, avvisad) och vilka av topp 5 som har signerat. Längst ned en live-rad med Solana-slot (publik RPC, varannan sekund) och SOL-pris (CoinGecko, varje minut). Valvsiffrorna är demo och märkta "Demo vault".
- **Bakgrund:** lila räfflat glas (24 ribbor) som stiger upp bakom app-fönstret och tonar ut uppåt.

## Sektioner
1. **Siffror:** en rad om att allt finns på Solana Explorer, sedan fem siffror som räknas upp (24 h, 3 of 5, 10 %, 0 SOL, 1).
2. **The vault:** tre flikar som byts var 6:e sekund (Fees land in the vault, Requests wait in public, Holders hold the keys) och ett mörkt app-fönster på svart räfflat glas.
3. **How it works:** tre steg med isometriska illustrationer (valv, lista, skanning) i trappsteg.
4. **Why co-sign:** ett citatkort som byts med fem flikar (The rug, The vault, The wait, The holders, The receipts).
5. **Signers:** två kort (Dev key, Holder keys) med isometrisk grafik och tre siffror under varje.
6. **Spend rules:** text och checklista till vänster, ett kort med uttagsförfrågan #14 till höger (staplar för belopp, signaturer och väntetid, och en notis "Holder signed").
7. **Security:** sex rutor med små levande kort (dev-nyckeln nekas, 24 h som fylls timme för timme, signerat meddelande med nonce, release och veto, spend cap, uppgraderingsnyckeln bränd).
8. **Holders:** tre roller (Holder, Signer i svart med räfflat glas, Dev) med punktlistor.
9. **FAQ:** dragspel med sex frågor.
10. **CTA:** lila räfflat glas i full bredd, rubrik och två knappar.
11. **Footer:** logga, tre kolumner med länkar och lila räfflat glas längst ned.

**Docs (`/docs/`):** sidomeny med grupper (Getting started, The vault, Holders, Reference), innehåll i mitten, "On this page" till höger, föregående och nästa sida längst ned. Tio sidor.

## Typsnitt
- **Rubriker:** Syne 600, tät spärrning. Hero 40–60 px, sektionsrubriker cirka 32–40 px.
- **Brödtext:** Geist (variabel), 15–17 px.
- **Mono:** Geist Mono för CA, siffror i panelen, etiketter och kod.

## Färger
Ljust tema.
- Bakgrund `#fdfdfd`, vita ytor `#ffffff`, ram `#f4f4f4`
- Linjer `#e5e5e5`, prickar i rutnätet `rgba(10,10,10,.08)`
- Text `#0a0a0a`, dämpad `#525252`, svag `#737373`
- Accent lila `#7c42fa`, mörk lila `#5e25e4`, ljus lila yta `#f3edff`, lavendel `#e0d1ff`
- Räfflat glas: från `#4f17d6` och `#6d2cf7` till `#c4abff`, med ljusa kanter på varje ribba

## Komponenter
- **Fluted:** räfflat glas av 9–26 ribbor där en gradient förskjuts per ribba. Fyra toner: violet (hero), dark (flikar, Signer-kortet), cta och foot. Ljuset glider långsamt.
- **Rule och Cross:** tunna linjer i full bredd med plus-kors där kolumnerna möts.
- **Reveal och Words:** allt glider in vid scroll, rubriker ord för ord.
- **LiveVault:** app-fönstret i heron.
- **CaChip:** CA-pill med etikett, adress (kortad på mobil) och Copy med bock.
- **Små levande kort:** staplar som fylls, räknare som tickar, en notis som glider in.

## Mobil
En kolumn. Headern visar märke, Buy och meny. Rubriken bryts på tre rader och knapparna ligger bredvid varandra. CA-pillen visar `CoSign…pump`, och app-fönstret staplas med valvet överst och förfrågningarna under. Siffrorna blir två och två, flikarna och stegen staplas, och korten i Security och Holders kommer ett och ett.

## Grafik
`kalla/grafik/grafik.html` ritar allt (öppna med `#pfp`, `#banner`, `#launch` eller `#og`).
- **Pfp:** den vita dubbla bocken på lila räfflat glas.
- **Banner:** vit botten med prickar, rubriken uppe till vänster, en mono-rad under och kortet för förfrågan #14 på lila räfflat glas till höger. Märket syns inte, och nedre vänstra hörnet är tomt.
- **Launch-bild:** märke + Cosign uppe till vänster, pillen "Live on pump.fun · $COSIGN", rubriken, en mening och app-fönstret på räfflat glas.
- **Og-bild:** samma som launch-bilden i 1200 × 630.

## Får inte
- Bli mörk. Mörkt finns bara i flik-fönstret och Signer-kortet.
- Byta lila mot en annan accent eller lägga till fler accentfärger.
- Tappa rutnätet, plus-korsen och det räfflade glaset. Utan dem blir det en vanlig vit SaaS-sida.
- Använda något från enshrinc.com: namn, logga, texter eller "Verified by"-märken.
- Likna Wrapped (krämvitt papper och ultramarin). Cosign är kritvit med lila glas.

## Grund
Källkoden i `kalla/` bygger på Liams klon av enshrinc.com, med eget namn, egna texter, eget märke och egen produkt. En ny coin i den här looken utgår från `kalla/`: byt namn och länkar i `src/data/site.ts`, texterna i sektionerna och docs, och bygg med `npx vite build --base=/looks/<slug>/demo/` (eller utan `--base` för en egen domän).

## Används i
- COSIGN ($COSIGN), demo-coin, december 2026
