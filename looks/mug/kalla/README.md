# Mug (källkod till looken i biblioteket)

Det här är källkoden till demosajten i `looks/mug/demo/`. Coinen MUG ($MUG) är påhittad. Stilen kommer från en klon av getimmortal.fun, men namn, texter, märke och produkt är egna.

## Starta

Dubbelklicka på `start.bat`. Första gången installeras paketen, sedan öppnas sajten på http://localhost:5173.

## Bygga demon till biblioteket

```
npm install
npx vite build --base=/looks/mug/demo/
```

Kopiera sedan innehållet i `dist/` till `looks/mug/demo/`.

## Var saker finns

- `src/config/brand.ts`: namn, ticker, logga, köplänk och share-länk.
- `public/official.json`: CA (läses av CA-pillen var 15:e sekund).
- `src/lib/traders.ts`: live-ansiktena (de senaste pump.fun-traders från en publik Solana-RPC) och hur ett ansikte ritas från en adress.
- `src/lib/pixel.ts`: pixelgeneratorn (djur, päls, kläder, mössa, ögon, himmel).
- `src/pages/Home.tsx` och `src/components/home/`: hero, hallen, förklaringen, väggen, arkivet, galleriet och FAQ.
- `src/pages/Docs.tsx`: docs.
- `src/pages/Brand.tsx`: grafiken. Öppna `/brand#pfp`, `#banner`, `#launch`, `#og` eller `#gateway` och ta en skärmdump av `#art`.
- `public/assets/exhibits/`: CC0-konsten i galleriet och hallen (se `/artwork-credits`).
