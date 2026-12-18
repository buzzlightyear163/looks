# Recept: QED

Byggd för ERDOS ($ERDOS, "AI just solved another one."), en tech-memecoin på pump.fun som räknar live hur många av Erdős-problemen som är lösta och hur många som har ett bevis kontrollerat av dator (Lean). Demon i `demo/` är ERDOS-sajten. Den läser riktig data från ERDOS-sajtens server-funktion (`https://erdos-one.vercel.app/api/stats`), som i sin tur läser det öppna datasetet github.com/teorth/erdosproblems.

## Förebild
- Länk: ingen extern förebild. Looken kommer från Liams egen coin ERDOS (repo: buzzlightyear163/erdos, sajt: erdos-one.vercel.app).
- Vad Liam gillade (med hans egna ord): han bad om "matte-papper" med LaTeX-typsnittet och rött som en rättningspenna. Den första, tunna versionen tyckte han såg ut som "en blank vit sida med tidningstext" och ville ha "lite mer poppande allting". Av två nya varianter valde han den här (B, "QED") genom att skicka en skärmdump av den (18 december 2026).

## Känsla
En forskningsartikel som har blivit en live-terminal: vitt papper, tungt svart bläck, Computer Modern i fet vikt och ett svart ∎-block (slutet-på-beviset-rutan) som håller live-siffran. Rött används bara som rättningspenna.

## Passar till
Räknare, data-tracker, checker, forsknings-meta. Allt som bygger på en öppen datakälla med en siffra som rör sig (AI-meta, quantum-meta, vetenskap, "bevisat eller bara påstått").

## Första skärmen
Desktop: två kolumner, sedan en rad med räknare + graf, sedan Theorem-rutan. Allt ryms på 1440 × 900.
- **Svart rad överst (40 px, fast):** röd blinkande prick + "LIVE" i mono, ett rullande band i mono med de senaste händelserna (här: "#132 open (Lean) checked 16 Dec ∎ #1173 …", ∎ i rött som avskiljare), länkar till höger.
- **Vänster:** liten mono-rad ("erdos:live [math.CO] v518", versionsnumret är live-siffran), rubriken ERDOS i CMU Serif Bold 126 px, slogan i kursiv 34 px där slutet är rött ("AI just solved *another one.*"), en mening i grått. CA-ruta + röd köpknapp visas när CA finns.
- **Höger: det svarta ∎-blocket** (520 px brett): kursiv etikett, jättesiffra 128 px i vitt ("591 / 1,221"), en mätare med vit fyllning, röd del och ett rött streck med röd kursiv etikett ("Sep 2025: 379. The AI wave starts here."), och en röd mono-rad ("+212 since Sep 2025").
- **Rad 2:** "1.1 Proofs checked by computer" med siffran inringad av en handritad röd pennring (SVG som ritas in), plus/minus veckan och 30 dagar. Till höger "Figure 1" i pgfplots-stil: box-axlar, tick-markeringar inåt, svart och röd linje, siffror vid slutpunkterna och en röd anteckning med pil vid det största hoppet (räknas fram ur datan).
- **Theorem-rutan:** tjock svart ram. "**Theorem 1** (Erdős Problem #132, checked 16 Dec 2026)." följt av själva problemet i kursiv med riktig matte (KaTeX), "*Proof.* …" och en svart ∎. Till höger en liten tabell (problem, status i rött, prize, proof, area).

## Sektioner
1. **1.2 Every step of the counter:** booktabs-tabell (tjock linje över och under, tunn under rubriken) med tid, från, till, steg i rött och commit-länk.
2. **2 Timeline:** nyheter med källa på varje rad och en stämpel till höger: **ACCEPTED** (svart ruta, vit mono-text) eller **CLAIMED** (röd kant, lätt sned). Rader med problemnummer visar databasens status live.
3. **3 Buybacks:** en "Rule."-ruta med regeln i kursiv, summeringsrutor (SOL, tokens, dagar) och en booktabs-tabell som fylls från treasury-plånboken på kedjan.
4. **4 What we count:** "Definition 1", "Definition 2", "Remark 1–3" i artikelstil. Här står ärligt vad siffrorna räknar.
5. **Footer:** liten ∎ + ERDOS, länkar, en rad finstilt som säger att sajten inte är knuten till datakällan.

Varje sektion börjar med en 2 px svart linje och ett numrerat rubrikord som i en artikel ("2  Timeline").

## Typsnitt
Allt ligger lokalt i `demo/assets/fonts/` (woff2, delmängd för latin).
- **Rubriker och siffror:** CMU Serif Bold (Computer Modern, LaTeX-typsnittet). Hero 126 px, ∎-blockets siffra 128 px, sektionsrubriker 26 px.
- **Brödtext:** CMU Serif regular och kursiv, 15–18 px. Slogan och etiketter i kursiv.
- **Mono:** CMU Typewriter för bandet, tider, tabellsiffror, CA och små etiketter.
- **Matte:** KaTeX (dess typsnitt är också Computer Modern), i `demo/assets/vendor/katex/`.

## Färger
Ljust tema, vitt papper.
- Bakgrund `#FFFFFF`, bläck `#101010`, grått `#3B3B3B` och `#6F6F6F`, hårlinjer `#D9D9D9`/`#E4E4E4`
- Rättningspenna (enda färgen) `#D3131D`
- På svart botten används en ljusare röd `#FF2A33`/`#FF5A60` så att den syns

## Komponenter
- **∎-blocket:** helsvart ruta utan rundning eller skugga, vit jättesiffra, mätare med vit kant.
- **Pennringen:** ellips med darr och överlapp i början (som en riktig penna), ritas in med stroke-dashoffset när siffran ändras.
- **Figure 1:** egen SVG, inte ett diagrambibliotek. Box-axlar 0,8–1,2 px, ljust rutnät, tick inåt, bildtext "**Figure 1:** …" under.
- **Theorem-rutan:** riktig LaTeX-känsla (fet rubrik, kursiv sats, "Proof." och ∎).
- **Stämplar:** ACCEPTED/CLAIMED i mono med spärrning.
- **Booktabs-tabeller:** inga lodräta linjer, siffror högerställda i mono.

## Rörelse
- Bandet överst rullar långsamt (60 s per varv).
- LIVE-pricken pulserar.
- Den röda linjen i grafen ritas in en gång när sidan laddas, och pennringen ritas om när siffran går upp.
- Inget annat rör sig. Sidan ska kännas som tryck.

## Mobil
En kolumn. Svart band överst (utan länkar), ERDOS 88 px och sloganen, sedan ∎-blocket i full bredd (kant till kant) med siffran och mätaren, sedan den inringade räknaren, grafen och Theorem-rutan. Tabellerna får korta rubriker ("SOL", "Tx") och kan skrollas i sidled.

## Grafik
- **Pfp:** en svart ∎-ruta på vitt med en handritad röd pennring runt (`grafik/pfp.png`). Liam valde den framför den rena ∎-rutan (`grafik/pfp-plain.png`).
- **Banner:** vitt papper. Liten mono-rad, ERDOS och sloganen uppe till vänster, och den röda kurvan (Lean-bevisen över tid, riktig data) som en Figure till höger. Ingen ∎-ruta och nedre vänstra hörnet är tomt.
- **Launch-bild:** svart band med LIVE, ERDOS + sloganen, den inringade räknaren, ∎-blocket med siffran och mätaren, och kurvorna i full bredd längst ned. Status Live.
- **Og-bild:** samma i 1200 × 630.

## Får inte
- Bli krämvit eller beige. Det är Trench Wrappeds papper. QED är rent vitt.
- Lägga till en andra accentfärg. Rött är rättningspennan och inget annat.
- Bli tunn och grå (då blir det tidningstext, som Liam inte gillade). Rubriker och siffror ska vara feta och stora, och ∎-blocket ska väga tungt.
- Glas, gradienter, glöd, rundade kort eller skuggor.
- Byta Computer Modern mot ett annat serif-typsnitt.
- Påhittade siffror. Looken bygger på att allt är riktig data med källa.

## Används i
- ERDOS ($ERDOS), december 2026.
