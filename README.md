# Mes Tâches — To-Do List Offline

Application React de gestion de tâches, 100% utilisable hors ligne (stockage IndexedDB en local), avec catégories, dates et priorités.

## Développer en local

```bash
npm install
npm run dev
```

Ouvre ensuite `http://localhost:5173`.

## Générer l'APK Android — sans installer Android Studio

Tout se passe automatiquement sur les serveurs de GitHub (gratuit) :

1. Crée un dépôt GitHub et pousse ce projet dedans :
   ```bash
   git init
   git add .
   git commit -m "Première version"
   git branch -M main
   git remote add origin https://github.com/TON-COMPTE/TON-DEPOT.git
   git push -u origin main
   ```
2. Va dans l'onglet **Actions** de ton dépôt GitHub.
3. Le workflow **"Build Android APK"** se lance automatiquement à chaque push sur `main`
   (ou lance-le manuellement via le bouton **"Run workflow"**).
4. À la fin du build (2-4 minutes), descends jusqu'à la section **Artifacts** de la run
   et télécharge **app-debug-apk** → dézippe → tu as ton `app-debug.apk`.
5. Transfère l'APK sur ton téléphone Android et installe-le (autorise "sources inconnues"
   si demandé).

Tu n'as besoin d'installer ni Android Studio, ni le SDK Android : tout est fait dans le cloud.

## Personnaliser l'app

- `src/constants.js` → modifier les catégories et priorités
- `src/index.css` → couleurs et style
- `capacitor.config.json` → nom de l'app (`appName`) et identifiant (`appId`)

## Notes offline

- Les tâches sont stockées avec IndexedDB, directement sur l'appareil.
- Aucune fonctionnalité de l'app ne dépend d'internet après installation de l'APK.
