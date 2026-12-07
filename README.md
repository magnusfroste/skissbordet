# Skissbordet

Teknik åk 4–6 (Lgr22 TK.4-6.3.4): läsa en teknisk skiss — vyer, måttangivelser och modeller.
Statisk app, allt ritas i canvas, rösten är förinspelade mp3 (omni) och varje mening står också skriven.

## Filer
- `public/index.html` – start, HUD, canvas, svarskort
- `public/data.js` – nivåer, frågor, förklaringar och alla fraser appen säger
- `public/app.js` – Kotten, scenritning (vyer, mått, modeller), svarslogik, `window.__rost`
- `public/ljud/` – mp3 + `lines.js` (text → fil) + `rosten.js`
- `mp3.py` – genererar röst från exakt de strängar data.js innehåller
- `gor_ikon.py` – ikonerna (ritad ruta + måttlinje)
- `verify.cjs` – fakta, svarslogik, rösttäckning, Lgr22-citat

## Kommandon
```
node verify.cjs                                   # 0 fel = allt stämmer
SHIPHOLM_API_KEY=... python3 mp3.py               # nya repliker → mp3
python3 -m http.server 8080 --directory public    # lokal förhandsvisning
```

Deploy: push till `main` på `github.com/magnusfroste/skissbordet`; Shipholm bygger.
