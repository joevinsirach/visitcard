# Carte de visite · Joevin SIRACH

https://joevinsirach.github.io/visitcard/

QR code « ajouter le contact » (vCard), bouton de téléchargement de la fiche contact et liens directs.

- `/` : version actuelle (carte en verre + panneau d'actions) : `index.html`, `card.js`, `style.css` + `layout.css`.
- `/v1/` : première version, archivée (`v1/index.html`, `v1/card.js`, avec `style.css`).
- `/v2/` : redirige vers `/`.

Après une modification de `style.css`, `layout.css` ou `card.js`, incrémenter le `?v=` correspondant dans `index.html` (et `v1/index.html` pour `style.css`), sinon les navigateurs peuvent garder l'ancienne version en cache jusqu'à 10 minutes.

Les coordonnées, le logo et le générateur de QR viennent du repo [cv](https://github.com/joevinsirach/cv) (`/cv/data.js`, `/cv/assets/`), servi sur le même domaine : pour changer une coordonnée, modifier `person` dans `data.js` du repo `cv`. Si le nom, l'e-mail, le téléphone, la ville ou les liens changent, mettre aussi à jour les balises Open Graph / JSON-LD de `index.html` (les aperçus WhatsApp et LinkedIn ne lisent pas JavaScript).

Les chemins `/cv/...` étant absolus, la page ne s'affiche correctement qu'en ligne. `og.png` (1200×630) sert d'image de partage.
