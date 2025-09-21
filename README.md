# Teleprompt

Egyszerű, két nézetből álló teleprompter alkalmazás Vite + React 19 + Tailwind CSS 4 stackkel.

## Fő funkciók
- Beállítási nézet: szöveg, betűméret, görgetési sebesség és téma (dark / light) konfigurálása.
- Mintaszöveg betöltése egy gombnyomással.
- Teleprompter nézet automatikus felfelé görgetéssel, teljes képernyőre optimalizálva.
- Jobb felső sarokban lebegő gomb a beállításokhoz való visszatéréshez.
- Vite fejlesztői szerver 0.0.0.0-ra kötve, így egy másik eszközről (pl. iPad) is elérhető ugyanazon a hálózaton.

## Fejlesztői parancsok
```bash
npm install      # függőségek telepítése
npm run dev      # fejlesztői szerver (http://localhost:5173, hálózaton távolról is elérhető)
npm run build    # production build a dist mappába
npm run preview  # buildelt verzió gyors ellenőrzése
```

A fejlesztői szerver futtatásakor teljes képernyőre váltva kapod a telepromptert. Az iPad eléréséhez a számítógép IP-címét add meg a böngészőben (`http://<IP>:5173`).

## Deploy GitHub Pages-re
1. Inicializáld a Git repót, majd pushold GitHubra a `fodor99/teleprompter` tárolóba:
   ```bash
git init
git add .
git commit -m "Init teleprompter"
git branch -M main
git remote add origin git@github.com:fodor99/teleprompter.git
git push -u origin main
```
2. Egyszeri parancs a `gh-pages` branch létrehozásához és feltöltéséhez:
   ```bash
npm run deploy
```
   Ez felépíti a projektet és feltolja a `dist` tartalmát a `gh-pages` branchre.
3. A GitHub tárolóban a **Settings → Pages** menüpontban állítsd be a forrást `gh-pages` branchre (root). Pár perc után a teleprompter elérhetővé válik a `https://fodor99.github.io/teleprompter/` címen.

## Tailwind CSS 4
A projekt a Tailwind CSS 4 preview verzióját használja az `@tailwindcss/vite` pluginnel. A Tailwind osztályok a `src` könyvtárban és az `index.html`-ben lévő elemekre lesznek alkalmazva.
