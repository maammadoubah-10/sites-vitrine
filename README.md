# Marabout Cheikh — Site Vitrine Mystique

## Démarrage rapide

```bash
cd marabout-site
npm install
npm run dev
```

Ouvre http://localhost:5173

## Configuration

### Changer le numéro WhatsApp
Dans src/App.jsx, ligne 3 :
```js
const WHATSAPP_NUMBER = '221771234567'  // ton vrai numéro
```

### Modifier les services
Dans src/App.jsx, modifie le tableau `services` (titre, description, image, message WhatsApp).

### Ajouter des images
Place tes images dans public/ et référence-les avec /nom-image.jpeg

## Build production
```bash
npm run build
# Dépose le dossier dist/ sur Netlify (gratuit) → netlify.com
```
