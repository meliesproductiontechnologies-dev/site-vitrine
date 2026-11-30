# Méliès — site vitrine : mise en ligne

Site 100 % statique (HTML / CSS / JS, aucune dépendance, aucun build). Le dossier `melies-site/` se publie tel quel.

## 1. À faire AVANT de publier (5 min)
1. `assets/main.js` → bloc `CONFIG` en haut :
   - `email` : adresse réelle de réception (actuellement `contact@melies.tn`, à confirmer / créer).
   - `formEndpoint` : URL d'un service de formulaire (ex. Formspree, Getform, Netlify Forms). Vide = le formulaire ouvre le client mail du visiteur.
2. Remplacer `https://www.melies.tn/` par le domaine exact si différent (balises `canonical`, `og:*`, JSON-LD dans `index.html`, `robots.txt`, `sitemap.xml`, `.htaccess`).
3. Logos : les PNG viennent du Brand Book (pas de vecteur fourni). Remplacer `assets/logo-*.png` par les fichiers du dossier `02_Logo/` quand vous les avez (même noms de fichiers).

## 2. Option A — Hébergement statique gratuit (recommandé : rapide, HTTPS automatique)
**Cloudflare Pages** ou **Netlify** : créer un projet, glisser-déposer le dossier `melies-site/` (« Direct upload / Deploy manually »). Vous obtenez une URL de test immédiate.
Puis « Custom domain » → `www.melies.tn` et suivre les enregistrements DNS demandés (CNAME pour `www`).
Le fichier `_headers` est lu par les deux plateformes (sécurité + cache).

## 3. Option B — Hébergement mutualisé / cPanel
Envoyer **le contenu** de `melies-site/` (pas le dossier lui-même) dans `public_html/` via le gestionnaire de fichiers ou FTP. Le fichier `.htaccess` force HTTPS + www et active la compression/cache. Activer le certificat SSL (AutoSSL / Let's Encrypt) dans cPanel.

## 4. Domaine .tn
Chez le registrar où `melies.tn` a été acheté, ouvrir la zone DNS :
- Option A : `www` → CNAME vers l'hôte indiqué par Cloudflare/Netlify ; la racine `melies.tn` → redirection vers `www` (ou enregistrements A indiqués par la plateforme).
- Option B : enregistrement A de `@` et `www` vers l'IP de l'hébergeur (ou changer les serveurs DNS vers ceux de l'hébergeur).
La propagation DNS peut prendre de quelques minutes à 24 h.

## 5. Contrôles après mise en ligne
- `https://www.melies.tn/` s'ouvre en HTTPS, `melies.tn` redirige vers `www`.
- Test du formulaire (envoi réel), menu mobile.
- Partager le lien sur LinkedIn/Facebook pour vérifier l'aperçu (image `assets/og-image.png`).
- Google Search Console : ajouter le site et soumettre `sitemap.xml`.
- Lighthouse (Chrome > F12) : viser 90+ partout.

## 6. Contenu à valider par l'équipe
- Tarifs affichés = ceux du dossier AIR (marqués « prévisionnels »).
- Chiffres 27 / 10 / 17 présentés comme « signaux verbaux », sans nom de partenaire (la CNP n'est pas citée car l'accord n'est pas signé).
- Méliès AI présenté comme « en cours d'intégration », conformément au dossier.
- Noms de l'équipe : retirer ceux qui ne souhaitent pas apparaître (section `#equipe`).
- Photos réelles de studios/équipes à ajouter quand disponibles (cartes du hero = illustrations).
