# Recept: Mug

Byggd för MUG ($MUG, "Every wallet, a face"), en påhittad demo-coin. Varje Solana-adress ritar sitt eget pixelporträtt, och holders hamnar på väggen. Demon i `demo/` är en React-sajt (Vite + TypeScript). Källkoden ligger i `kalla/`.

## Förebild
- Länk: https://getimmortal.fun (Liams klon ligger i `C:\Clonade hemsidor\immortal`).
- Vad Liam gillade: han bad att få in klonen i biblioteket (14 december 2026) och godkände första skärmen med MUG (17 december).
- Det som är taget är känslan: vit sida med regnbågsljus, solfjädern av porträttkort, Helvetica ihop med kursiv Times, 3D-hallen och arkivet med flygande bilder. Namn, texter, märke och produkt är egna. Inget från immortal (namn, logga, texter, launchpad-flödet) får användas.

## Känsla
Ett galleri med en glad ton: vitt och luftigt, regnbågsljus som en gloria under korten och pixelansikten som får sajten att le. Lekfull men dyr, som en konsthall som säljer klistermärken.

## Passar till
PFP-coins, holder-väggar, sociala coins, allt med genererad konst. Passar när produkten är något man vill visa upp och dela.

## Första skärmen
- **Header:** pixelansiktet i regnbåge + ordet "mug" i Helvetica 600, nav i mitten (How it works, The wall, Gallery, FAQ, Docs), CA-pill med Copy, X och en svart "Buy $MUG"-knapp. Headern glider undan när man scrollar ned.
- **Rubrik:** "Every wallet, *a face*", Helvetica 500 med tät spärrning och andra halvan i kursiv Times. Mycket stor (cirka 120 px på desktop).
- **Brödtext:** två rader i grått.
- **Knappar:** svart "Buy $MUG" med plus och ljus "Find my face" med ett litet pixelansikte.
- **Solfjädern (live-data):** nio porträttkort i en båge som driver långsamt och går att dra, klicka och styra med pilar. Korten visar ansiktena för de nio plånböcker som senast handlade på pump.fun, hämtade från en publik Solana-RPC var 30:e sekund. Under bågen står plånboken i mitten och "pump.fun trader · 18s ago". Utan svar från RPC:n visas demo-plånböcker.
- **Bakgrund:** ett mjukt regnbågsljus (cyan, blå, rosa, orange, gul) som en båge bakom korten.
- **Find my face:** en dialog där man klistrar in vilken adress som helst och får sitt ansikte, och kan spara det som PNG.

## Sektioner
1. **Hallen:** en 3D-korridor (WebGL) med tolv inramade CC0-verk som man går igenom när man scrollar, två rader text ("Charts fade, *faces stay*", "Every wallet has *a face*") och pixelansiktet som port längst in. Utan WebGL visas en stillbild.
2. **How it works:** "Your address, *Your face*" med tre steg till vänster och ett porträttkort i en ruta med regnbågsljus till höger.
3. **The wall:** sex siffror (ansikten på väggen, senaste traden, antal Shibas, Cats och Frogs, uppdatering), ett kort för $MUG, upp till tolv ansikten från live-traders och en aktivitetslista till höger. Allt räknas från live-datan.
4. **Arkivet:** "Faces outlive *the chart*" medan CC0-bilderna flyger förbi i 3D.
5. **Galleriet:** "Faces that *came before*", en vågrät remsa med CC0-klassiker (Nouns, CrypToadz, mfers, Chain Runners, XCOPY, Pebbles) som öppnas i en dialog.
6. **FAQ:** fem frågor som fälls ut, med stor kursiv rubrik.
7. **Avslut:** pixelansiktet, "Put your face *on the wall*", Buy och Find my face, regnbågsljus bakom.
8. **Footer:** märke, CA, länkar och Share on X.

**Undersidor:** `/docs` (sidomeny med sex delar, tabell över drag, fyra exempelansikten), `/tour` (3D-galleri i helskärm), `/artwork-credits` (alla CC0-verk med länkar) och `/brand` (grafiken, inte länkad).

## Typsnitt
Systemtypsnitt, inget laddas ned.
- **Rubriker och brödtext:** Helvetica Neue / Helvetica / Arial, 500 för rubriker, spärrning cirka −0.055em.
- **Accent:** kursiv Times New Roman på andra halvan av varje rubrik (`<em>`).
- Inga mono-typsnitt.

## Färger
Ljust tema.
- Bakgrund `#ffffff`, dimma `#f6f6f7`
- Linjer `#e6e6e8`
- Text `#141416`, dämpad `#646469`
- Regnbågen: `linear-gradient(115deg, #69effc, #453cff 28%, #f279e2 50%, #ff6044 72%, #ffda54)`, alltid suddig som ljus, aldrig som platt yta (utom i märket)
- Svart `#141416` för huvudknappar

## Komponenter
- **Porträttkortet:** vitt kort med 4–5 % ram, pixelbild och en rad med "$MUG" + kort adress och märket.
- **Solfjädern:** nio kort med vinkel, förskjutning och skala som räknas från avståndet till mitten.
- **Pixelgeneratorn:** `lib/pixel.ts` ritar ansiktet från en seed. `lib/traders.ts` gör adressen till seed.
- **Runda knappar:** vita med tunn kant eller svarta, alltid helt rundade.
- **CA-pill:** etikett, adress (kortad i headern, hel i footern och docs) och svart Copy.
- **Dialoger:** native `<dialog>` med suddig bakgrund.

## Rörelse
- Solfjädern driver hela tiden och saktar ned när ett kort står i mitten.
- Hallen och arkivet styrs av scroll.
- Väggen och aktiviteten byter innehåll var 30:e sekund, och "ago"-tiderna tickar.
- Allt stannar vid "reduced motion".

## Mobil
En kolumn. Headern visar märke, Buy och meny (CA-pillen ligger i footern). Rubriken bryts på två rader, knapparna ligger bredvid varandra och solfjädern visar två och ett halvt kort. Siffrorna på väggen blir två i bredd, och ansiktskorten och aktivitetslistan staplas under $MUG-kortet.

## Grafik
`kalla/src/pages/Brand.tsx` ritar allt (öppna `/brand#pfp`, `#banner`, `#launch`, `#og` eller `#gateway`).
- **Pfp:** pixelansiktet i regnbåge på vitt, med regnbågsljus nedtill.
- **Banner:** rubriken uppe till vänster, en grå rad under och fem porträttkort i en båge till höger, utan märket på korten. Nedre vänstra hörnet är tomt.
- **Launch-bild:** märke + mug uppe till vänster, pillen "Live on pump.fun · $MUG", rubriken, en mening och solfjädern med nio kort över regnbågsljuset.
- **Og-bild:** samma som launch-bilden i 1200 × 630. Den används också som share-kort.
- **Gateway:** pixelansiktet på genomskinlig botten, porten i 3D-hallen.

## Får inte
- Bli mörk eller få en enfärgad accent. Färgen kommer bara från regnbågsljuset och konsten.
- Byta Times-kursiven mot ett annat accenttypsnitt.
- Ha regnbågen som platt bakgrund. Den är alltid ljus och suddig.
- Använda något från getimmortal.fun: namn, logga, texter eller launchpad-studion.
- Likna Wrapped, som är krämvitt papper med ultramarin och story-kort. Mug är kritvit med regnbågsljus och porträttkort.

## Grund
Källkoden i `kalla/` bygger på Liams klon av getimmortal.fun, med eget namn, egna texter, eget märke och egen produkt. Launchpad-studion och checkout-flödet är borttagna. En ny coin i den här looken utgår från `kalla/`: byt `src/config/brand.ts`, `public/official.json`, märket i `public/assets/brand/` och texterna, och bygg med `npx vite build --base=/looks/<slug>/demo/` (eller utan `--base` för en egen domän).

## Används i
- MUG ($MUG), demo-coin, december 2026
