# Aerix Visual — liens et carte de visite

Mini-page statique responsive. Aucun framework, cookie, traceur, CDN ou dépendance externe.
Le logo d'origine noir est affiché en blanc via CSS, sans modifier la source.

## Prévisualiser sur Mac
Depuis le dossier racine extrait :
```sh
python3 -m http.server 8000 --directory public
```
Ouvrir http://localhost:8000. Le lien de partage local n'est pas un lien public.

## GitHub
Créer un dépôt dédié nommé `aerix-visual-links` (privé conseillé, sans README initial).
```sh
git init -b main
git add .
git commit -m "Initialisation Aerix Visual"
git remote add origin https://github.com/ManuelNavis/aerix-visual-links.git
git push -u origin main
```
Authentification GitHub nécessaire. Si Git n'a pas d'identité configurée, définir une identité avant le commit.

## Cloudflare Pages
Dans le tableau de bord Cloudflare > Workers & Pages, créer une application Pages,
puis connecter le dépôt GitHub dédié. Autoriser uniquement ce dépôt.
- Nom du projet : aerix-visual-links (sous réserve de disponibilité).
- Branche de production : main
- Framework : None
- Commande de build : laisser vide ou `exit 0`
- Répertoire de sortie : `public`
- Répertoire racine : racine du dépôt

Déployer puis ouvrir l'URL *.pages.dev réellement attribuée.
Tester les liens, le partage et le fichier de contact sur téléphone.
Pour un QR code imprimé, utiliser idéalement un domaine personnalisé pérenne
et ajouter ce domaine au projet dans Cloudflare avant de générer le QR.

Documentation : https://developers.cloudflare.com/pages/framework-guides/deploy-anything/

## Mise à jour
Modifier les liens dans public/index.html et la fiche public/contact.vcf.
Le portfolio pointe actuellement vers Instagram ; TikTok est indiqué comme à venir.
Après déploiement, ajouter l'adresse publique réelle à la carte vCard si souhaité.
Les coordonnées professionnelles sont publiques sur le site une fois déployé.
