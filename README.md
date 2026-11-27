# Portfolio Kamil Benmadi

- `index.html` : V1 (R&D Robotique), `academic.html` / `academic/` : V2 (Academic CV)
- Local : ouvrir `index.html` ou `python3 -m http.server 3000`
- Tests : `node scripts/verify_portfolio.js && node scripts/test_image_modal_and_media.js && node scripts/test_v3_features.js`

## Publication (GitHub Pages)
1. Initialiser le dépôt et pousser vers GitHub (`.gitignore` exclut `archive/`, `node_modules/`, `assets/media/originals/`, `.agents/`, `*.zip`) :
```bash
cd /home/milka/portfolio
git init
git add .
git commit -m "Initial commit: Portfolio V1 & V2 ready for GitHub Pages"
git branch -M main
git remote add origin https://github.com/1000K-sudo/<REPO_NAME>.git
git push -u origin main
```
2. Sur GitHub : **Settings > Pages > Build and deployment > Deploy from a branch** (`main` / `/ (root)`).
3. Une fois l'URL publique connue, rendre `og:image` absolu dans `index.html`, `academic.html` et `academic/index.html` (ex. `https://1000k-sudo.github.io/<REPO_NAME>/assets/og-cover.jpg`) pour l'aperçu LinkedIn.
