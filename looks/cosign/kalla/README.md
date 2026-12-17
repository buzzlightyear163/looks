# Cosign (källkod till looken i biblioteket)

Det här är källkoden till demosajten i `looks/cosign/demo/`. Coinen COSIGN ($COSIGN) är påhittad. Stilen kommer från en klon av enshrinc.com, men namn, texter, märke och produkt är egna.

## Starta

Dubbelklicka på `start.bat`. Första gången installeras paketen, sedan öppnas sajten på http://localhost:5173.

## Bygga demon till biblioteket

```
npm install
npx vite build --base=/looks/cosign/demo/
```

Kopiera sedan innehållet i `dist/` till `looks/cosign/demo/`.

## Var saker finns

- `src/data/site.ts`: namn, ticker, CA, länkar och menyn.
- `src/sections/Hero.tsx`: hero, siffror, valvet, stegen och "Why co-sign".
- `src/components/LiveVault.tsx`: valv-panelen i heron (live slot och SOL-pris).
- `src/sections/Rest.tsx`: signers, regler, säkerhet, roller, FAQ, CTA och footer.
- `src/data/docs.ts`: all text i docs.
- `grafik/grafik.html`: pfp, banner, launch-bild och og-bild (öppna med #pfp, #banner, #launch eller #og).
