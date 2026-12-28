# La Brasserie du Coin

Site vitrine d’une brasserie parisienne fictive : carte, galerie, contact et demande de réservation d’événement.

## [Voir le site en ligne](https://alcije.github.io/Restaurant-site-web/)

## Technologies

HTML, CSS et JavaScript, sans framework ni étape de build. Hébergé sur GitHub Pages.

## Fonctionnalités

- Mise en page adaptée au mobile, avec menu dédié
- Formulaire de réservation qui prépare un e-mail dans la messagerie du visiteur
- Focus clavier visible et respect de la réduction des animations

## Sécurité

- Content Security Policy limitant les scripts au code du site
- Polices hébergées avec le site
- Validation des champs et encodage du contenu de l’e-mail
- Lien externe protégé par `noopener noreferrer`

Le fichier `_headers` contient des en-têtes supplémentaires (HSTS, anti-iframe) pour Netlify ou Cloudflare Pages. GitHub Pages ne l’applique pas.

## Lancer en local

Ouvrir `index.html` dans un navigateur.

## Crédits

- Photos : [Unsplash](https://unsplash.com)
- Polices : Libre Caslon Text et Source Sans 3, sous licence SIL OFL (voir `fonts/`)

Projet de démonstration : ce restaurant n’existe pas.
