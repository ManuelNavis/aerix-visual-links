# Aerix Visual — liens et carte de visite

Mini-page statique responsive, sans traceur ni dépendance externe. Le logo d'origine noir est affiché en blanc via CSS.

## Publication GitHub Pages

Source : branche `main`, dossier `/docs`. Les modifications dans ce dossier sont automatiquement déployées par GitHub Pages.

## Prévisualisation locale

```sh
python3 -m http.server 8000 --directory docs
```

Ouvrir http://localhost:8000.

## Modifier la page

Mettre à jour `docs/index.html` (liens), `docs/contact.vcf` (contact) et `docs/assets/style.css` (apparence). Le portfolio redirige vers Instagram et TikTok est annoncé comme à venir.

## Hébergement Cloudflare Pages (facultatif)

Connecter ce dépôt, branche `main`, framework None, build vide ou `exit 0`, dossier de sortie `docs`. Le fichier `_headers` est prévu pour Cloudflare ; il n'est pas appliqué par GitHub Pages. Documentation : https://developers.cloudflare.com/pages/framework-guides/deploy-anything/
