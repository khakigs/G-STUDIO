# G-STUDIO MEDIA - Actu Gaming & Tech

Bienvenue sur le dépôt du projet **G-STUDIO MEDIA**, un site web média moderne, interactif et ultra-rapide axé sur l'actualité des jeux vidéo et des nouvelles technologies. Il a été conçu spécifiquement pour la diffusion de contenus adaptés aux réseaux sociaux modernes (TikTok, Facebook, Twitch, etc.).

---

## 🌟 Fonctionnalités Clés

1. **Design System Cyber-Néon Premium** :
   - Thème sombre immersif avec des accents de lueurs néon (Cyan, Violet et Rose).
   - Esthétique moderne en verre dépoli (Glassmorphism) et effets de transition ultra-fluides.
   - Entièrement adaptatif (Responsive) pour une lecture parfaite sur Mobile, Tablette et PC.

2. **Flux Média Interactif & Filtres Dynamiques** :
   - Grille de publications mêlant **Articles d'actualité** et **Vidéos / Vlogs**.
   - Filtrage en temps réel par catégorie (Gaming, Technologie, Actu, Vidéos) et recherche textuelle instantanée.
   - **NOUVEAU** : Système de *Favoris* persistants.
   - **NOUVEAU** : Système de *Commentaires interactifs* en temps réel pour chaque post (avec pseudo).

3. **Tableau de Bord Créateur Intégré (Admin)** :
   - Ajoutez de nouveaux articles ou vidéos directement depuis le site grâce à une interface intuitive (Modale Créateur).
   - Les publications créées s'ajoutent instantanément en haut du flux et persistent grâce à l'utilisation de `localStorage`.

4. **Application PWA (Progressive Web App)** :
   - Le site est une véritable **application installable** sur PC (via Chrome/Edge) et Mobile (iOS/Android).
   - Support hors-ligne basique grâce au Service Worker (`sw.js`).
   - Icône d'application dédiée et affichage en plein écran.

5. **Lecteurs Médias Embarqués** :
   - Modale de lecture d'articles complète et esthétique avec boutons de partage simulés.
   - Modale avec lecteur vidéo HTML5 intégré lisant des flux vidéo fluides.

5. **News Ticker Réactif** :
   - Bandeau défilant sous le header pour afficher en continu les dernières actus chaudes ("Flash Info").

---

## 🛠️ Stack Technique

- **Structure** : HTML5 sémantique.
- **Style** : CSS3 moderne, variables de thèmes, Flexbox & Grid, transitions et animations CSS pures (aucun framework externe comme Tailwind pour garder le contrôle total du design).
- **Logique** : Vanilla JavaScript (ES6+), manipulation dynamique du DOM et persistance via l'API Web Storage (`localStorage`).
- **Icônes** : Pack d'icônes SVG Lucide.

---

## 🚀 Comment lancer le projet localement ?

Puisque le projet est conçu en technologies web natives sans compilation nécessaire, vous pouvez le lancer instantanément :

### Option 1 : Double-clic simple
Double-cliquez simplement sur le fichier `index.html` pour l'ouvrir dans n'importe quel navigateur internet.

### Option 2 : Serveur local rapide (Recommandé)
Pour que toutes les fonctionnalités médias et locales fonctionnent de manière optimale avec les meilleures performances, vous pouvez lancer un serveur local.

**Avec Python :**
Si vous disposez de Python installé, ouvrez un terminal dans ce dossier et lancez :
```bash
python -m http.server 8000
```
Puis accédez à `http://localhost:8000` dans votre navigateur.

**Avec Node.js / NPM :**
Vous pouvez utiliser le serveur ultra-léger `serve` ou `http-server` :
```bash
npx serve
```
Ou installez et lancez :
```bash
npm install -g http-server
http-server
```

---

## 🌍 Mettre en Ligne le Site (Déploiement)

Puisque ce projet est "statique" (fichiers HTML, CSS et JS purs), vous pouvez le mettre en ligne gratuitement en quelques clics :

### Option 1 : Vercel (Recommandé)
1. Allez sur [Vercel](https://vercel.com) et créez un compte.
2. Téléchargez l'outil en ligne de commande : `npm i -g vercel`.
3. Dans ce dossier, exécutez la commande `vercel`, connectez-vous, et suivez les instructions.
4. Vercel vous donnera une URL en `https://votre-site.vercel.app` en quelques secondes !

### Option 2 : Netlify
1. Allez sur [Netlify Drop](https://app.netlify.com/drop).
2. Glissez-déposez simplement le dossier complet de votre projet (`gaming-tech-media`) dans la fenêtre.
3. Votre site PWA sera immédiatement en ligne avec une URL unique.

### Option 3 : GitHub Pages
1. Créez un dépôt sur GitHub et poussez-y ce code.
2. Allez dans *Settings > Pages* de votre dépôt, choisissez la branche `main` et enregistrez.

---

## ✍️ Administration / Publication

Pour ajouter un nouveau contenu :
1. Cliquez sur le bouton **Publier** dans le menu ou sur le bouton flottant de réglages/curseurs en bas à droite de l'écran.
2. Choisissez le type de post (**Nouvel Article** ou **Nouvelle Vidéo**).
3. Remplissez les champs requis (Titre, catégorie, résumé, contenu/vidéo, etc.).
4. Cliquez sur **Publier sur le flux**. Votre article apparaît en tête de liste et y restera même si vous actualisez la page !
