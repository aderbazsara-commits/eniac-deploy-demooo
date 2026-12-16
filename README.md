# ENIAC Deploy Tracker

Mini-application HTML/CSS/JS pour la formation « Web Deployment: From Localhost to the World » (Club ENIAC – ENSA Safi).

## Structure
index.html · style.css · script.js · .gitignore (aucun build, aucune dépendance)

## 1. Tester en local
Double-cliquez sur index.html, ou : `npx serve .`

## 2. Envoyer sur GitHub
Créez un repository vide `eniac-deploy-demo` sur github.com (sans README), puis dans Git Bash, dans ce dossier :

    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/VOTRE-NOM/eniac-deploy-demo.git
    git push -u origin main

## 3. Déployer avec Vercel
1. vercel.com → Sign Up → Continue with GitHub
2. Add New → Project → Import à côté de eniac-deploy-demo
3. Framework Preset : Other · Build Command : vide · Output Directory : vide ou ./ · Install Command : vide
4. Deploy → ouvrir l'URL .vercel.app

## 4. Déployer avec GitHub Pages
1. Repository → Settings → Pages
2. Source : Deploy from a branch · Branch : main · Dossier : / (root) → Save
3. Attendre 1 à 2 minutes : https://VOTRE-NOM.github.io/eniac-deploy-demo/

## 5. Modifier et republier
Dans script.js, changez `const VERSION = "1.0";` en "1.1", puis :

    git add .
    git commit -m "Version 1.1"
    git push

Vercel et GitHub Pages republient automatiquement. Rafraîchissez l'URL (Ctrl+F5).

## Erreurs fréquentes
- 404 sur GitHub Pages : index.html doit être à la racine, Pages activé sur main.
- Page sans style : vérifier les chemins relatifs (style.css, pas /style.css) et la casse.
- Modification invisible : commit + push oubliés, ou cache (Ctrl+F5).
