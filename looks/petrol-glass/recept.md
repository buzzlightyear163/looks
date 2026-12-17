# Recept: Petrol Glass

Byggd för BRIEFED ($BRIEFED, "Your AI, briefed on the trenches."), en MCP-server som ger Claude sju live-verktyg för trenches (find_copies, check_payouts, stock_link, top_holders, coin_snapshot, markup och dev_check). Demon i `demo/` är BRIEFED-sajten. Playground på Tools-sidan kör verktygen live mot BRIEFEDs API.

## Förebild
- Länk: ingen sajt. Grunden är Liams Velum-sajt (layout, typsnitt, komponenter). Den mörka två-kolumns-hero:n kom från en skärmdump Liam skickade: en mörk AI-verktygssajt med en "Intelligence session"-ruta full av stat-rutor till höger och verktygskort med mini-grafik under.
- Vad Liam gillade (hans ord): "sånna här rutor", gärna i "Liquid Glass så det ser ut som en dyr och clean hemsida för ett ai verktyg". Valde den mörka varianten framför den ljusa.

## Känsla
En dyr AI-produkt på natten: djup petrol-svart botten, frostat glas med ljuskanter, en aqua-accent och en glödande horisont.

## Passar till
AI-verktyg, MCP-server, checker, terminal, verktyg. Allt där produkten är ett svar på en fråga och siffrorna ska synas i rutor.

## Första skärmen
Två kolumner på desktop, en på mobil (texten först, glasrutan under).
- **Header:** B-märke på petrol-ruta + ordet "briefed" i Bricolage 800, nav (Tools, Developers, Guides, Updates, FAQ), sök, X, CA-pill med kopiera, aqua "Add to Claude"-knapp. Announce-bar överst med senaste uppdateringen ("Update · dev_check: what did the dev do? · All updates").
- **Vänster:** glas-pill ("Claude connector · Built on MCP"), rubrik "Your AI," i Inter Tight 700 + andra raden i Instrument Serif kursiv, en mening i klartext om vad det är, aqua primärknapp + kopiera-URL-pill (svart "MCP"-etikett), tre steg på en rad (1 Copy the link, 2 Paste in Claude, 3 Ask), "Works with"-chips och CA-pill.
- **Höger:** glasrutan "This is your Claude" med Example-tag och Live-länk. Flikar med frågor överst. Inne i rutan: fråga (bubbla), verktygsrad "BRIEFED · find_copies · Completed · 412 ms", en mening svar, tre stat-rutor i glas, en delad stapel med färgnycklar, och källa i foten. Spelar upp fem scener automatiskt.
- **Bakgrund:** aurora-fläckar i petrol/aqua bakom glaset och en glödande horisont-båge längst ned som tonar ut.

## Sektioner
1. **The toolkit:** "Seven tools. *One link.*" och ett glaskort per verktyg, var och ett med en egen SVG-minigrafik (nätverk av kopior, utbetalningsrader, aktie mot meme-linje, holder-staplar, snapshot-sparkline).
2. **How it works:** tre glaskort med steg-nummer och en liten mock i varje (URL-pill, Claude-formulär, chattbubbla).
3. **Guides / Watch it work:** lista med fem frågor till vänster (progress-linje på den aktiva), ett Claude-fönster i glas till höger som spelar chatten med verktygsanrop och rader med staplar.
4. **Ten tabs, or one question:** två glaskort, utan och med produkten.
5. **Coming next:** fyra glaskort med "Coming"-tag (ärlig larp).
6. **Token:** stor glaspanel med tickern i gradient-text och fakta-rutor.
7. **FAQ:** Velums fäll-ut-rader i glas.
8. **CTA:** centrerad glaspanel "Brief *your AI.*".
9. **Footer:** mörk, stort genomskinligt ordmärke, "Data from … Not financial advice."

Undersidor: **/tools** (playground med flikar, formulär till vänster, live-resultat som rutor och rader till höger, "Show what Claude receives"), **/developers** (sticky glasmeny, numrerade steg, kodblock med flikar), **/guides**, **/updates** (en logg över vad som har släppts, nyast först, med bild per uppdatering).

## Typsnitt
- Rubriker: Inter Tight 700, letter-spacing −0.05em, radavstånd 0.96. Andra raden i Instrument Serif 400 kursiv. Hero `clamp(44px, 4.7vw, 70px)`, 46 px på mobil.
- Brödtext: Instrument Sans 400, 15–18 px.
- Ordmärke: Bricolage Grotesque 800.
- Mono: IBM Plex Mono 400/500 för verktygsnamn, URL och kod.
- Etiketter: 11 px, 700, versaler, letter-spacing 0.12–0.14em.

## Färger
Mörkt tema.
- Botten `#061012`, footer `#02090A`
- Glas: vit 10 % → 3,5 % gradient, kant vit 12 %, blur 24 px + saturate 175 %
- Text `#EAF3F4`, dämpad `#A6BCBF`, svag `#7F9599`
- Accent aqua `#9FE2E8` (knappar `#C7F1F4` → `#9FE2E8` med mörk text `#062226`)
- Varumärkes-petrol `#1E5A66` (logo-rutan, pfp)
- OK `#7FE3B0`, varning `#E0A85E`
- Aurora: petrol `#2B7685` 55 %, aqua `#6ED6E0` 28 %

## Komponenter
- **Glas:** `.glass` = frostad fyllning + backdrop-blur + inre ljuskant (1 px vit överst) + rim-ljus via mask-gradient (ljusare i övre vänstra och nedre högra hörnet) + specular-skimmer upptill + djup skugga. Allt i `src/styles/glass.css`.
- **Stat-rutor:** små glasrutor med stor siffra (Inter Tight 24 px) och etikett under.
- **Delad stapel:** segment med 3 px mellanrum som växer in (flex-basis-animation), färgnycklar under.
- **Knappar:** aqua gradient-pill med glöd; sekundär = glas-pill.
- **CA- och URL-pillar:** svart/ljus etikett-cirkel + mono-text + kopiera-ikon.

## Rörelse
- Hero-scenerna: fråga → verktyget kör (spinner) → Completed → svar → rutor → stapel, cirka 3,5 s, sedan nästa scen efter 8,6 s.
- Sektioner tonar in vid scroll. Glaskort lyfter 3 px vid hover.
- Inget som rör sig hela tiden utom live-pricken.

## Mobil
En kolumn: pill, rubrik på tre rader, mening, full-bredd "Add to Claude", URL-pill, steg på en rad, chips, sedan glasrutan med flikar som scrollar i sidled. Verktygskorten scrollar i sidled med snap. Inget får vara bredare än skärmen: stora glöd-lager klipps med `overflow-x: clip`.

## Grafik
- Pfp: B-märket (ett B som också är en pratbubbla, två textrader som hål) i ljust aqua-glas med mjuk glans, på petrol-svart botten med aurora och samma glödande horisont som sajten (`pfp.png`, Liams val). Ljuset ritas med SVG-ljuseffekt; mjuka upp ljuset (blur på glans- och skugglagret) och rendera i 2x så ytan blir slät utan streck. Alternativ: vit keramik på klar petrol (`pfp-keramik.png`), petrol-keramik på ljust (`pfp-ljus.png`).
- Banner: rubriken uppe till vänster, en glasruta med ett verktygssvar till höger, horisont i botten. Inget märke, nedre vänstra hörnet tomt.
- Launch-bild: märke + ordmärke + grön "Live"-pill, rubriken, en mening, verktygsnamn som chips, glasrutan med fråga och svar till höger. Status alltid Live.

## Får inte
- Inte bli ljus eller vit (då glider den mot Velum).
- Inte grön accent (ORGANIC) och inte papper/kräm (Trench Wrapped).
- Inga platta kort utan glas, inga hårda vita kanter, ingen neon.

## Används i
- BRIEFED ($BRIEFED), december 2026. Demon uppdaterad 17 december till sajten med sju verktyg och Updates-sidan.
