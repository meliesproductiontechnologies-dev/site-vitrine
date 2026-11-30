# Méliès — site vitrine

Site de présentation de **Méliès Production Technologies** (Sfax, Tunisie) : place de marché de la photo et de la vidéo (studios, matériel, prestataires), avec un assistant IA qui donne la marche à suivre.

## Technique

- HTML5, CSS3 et JavaScript vanille : aucun framework, aucune dépendance, aucune étape de compilation.
- Polices Google Fonts (Plus Jakarta Sans, Syne, Bodoni Moda).

## Structure

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page unique du site |
| `404.html` | Page d'erreur |
| `assets/style.css` | Styles |
| `assets/main.js` | Interactions (menu, onglets marketplace, carrousel, formulaire) |
| `assets/*.jpg, *.png` | Logos, captures, photos de l'équipe |
| `_headers` | En-têtes de sécurité et de cache (Netlify / Cloudflare Pages) |
| `.htaccess` | Équivalent pour un hébergement Apache |
| `robots.txt`, `sitemap.xml` | Référencement |
| `DEPLOY.md` | Procédure de mise en ligne |

## Lancer en local

Double-cliquer sur `lancer-site.bat`, puis ouvrir http://localhost:8080.

## Mise en ligne

Voir `DEPLOY.md`. Le dossier peut être déposé tel quel sur Netlify, Cloudflare Pages ou GitHub Pages.
