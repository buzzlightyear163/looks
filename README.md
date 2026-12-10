# Looks

Liams designbibliotek. Varje look är en färdig stil för en ny coin: demosajt, pfp, banner, launch-bild och ett recept. Showroomet (`index.html`) visar alla looks som kort och läser listan från `looks.json`.

Nya looks byggs i Claude-projektet **Designlabbet**. Coin-byggen väljer en look härifrån i stället för att utgå från gamla mallar.

## Struktur

```
index.html          showroomet
looks.json          innehållsförteckningen (en rad per look)
api/                små hjälpfiler (proxy, raydium, rpc) som hämtar data åt demosajterna när webbläsaren inte når källan direkt
looks/_mall/        tomt recept att kopiera
looks/<slug>/
  recept.md         allt som behövs för att bygga om looken
  preview.png       skärmdump av första skärmen (1600 × 1000)
  demo/             demosajten med en påhittad coin, som statisk sajt
  grafik/           pfp, banner och launch-bild
```

## Lägga till en look

1. Kopiera `looks/_mall/` till `looks/<slug>/` och fyll i `recept.md`.
2. Lägg demosajten i `demo/` (färdigbyggd statisk sajt) och grafiken i `grafik/`.
3. Ta en skärmdump av första skärmen och spara den som `preview.png`.
4. Lägg till en rad i `looks.json`:

```json
{
  "slug": "exempel",
  "name": "Exempel",
  "summary": "En mening om looken.",
  "fitsFor": ["köpmotor", "launchpad"],
  "reference": "https://förebilden.xyz",
  "fonts": ["Geist", "Geist Mono"],
  "colors": ["#060B14", "#9FD8FF", "#EDEDED"],
  "demo": "looks/exempel/demo/",
  "preview": "looks/exempel/preview.png",
  "added": "2026-12-05"
}
```

5. Pusha. Vercel deployar automatiskt.

## Regler

- En ny look får inte likna någon som redan finns i biblioteket.
- Ta känslan från förebilden, kopiera aldrig sajten.
- Första skärmen ska vara grym på mobil.
- Banner: pfp-objektet syns aldrig och nedre vänstra hörnet är tomt. Launch-bild: status alltid Live.
