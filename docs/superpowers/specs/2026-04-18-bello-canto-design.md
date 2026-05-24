# Bello Canto — Site Web Pizzeria

## Résumé

Site vitrine single-page pour la pizzeria **Bello Canto**, avec menu interactif et commande en ligne via WhatsApp/email. Aucun backend requis.

---

## Stack technique

- **HTML5 + CSS3 + JavaScript vanilla** — pas de framework, pas de dépendances
- Hébergement statique (GitHub Pages, Netlify, OVH, etc.)
- Compatible mobile (responsive)

---

## Palette & typographie

| Rôle | Valeur |
|------|--------|
| Rouge principal | `#8B1A1A` |
| Crème fond | `#FDF6E3` |
| Vert olive | `#4A5E3A` |
| Brun bois | `#6B3A2A` |
| Typographie titres | Playfair Display (Google Fonts) |
| Typographie corps | Lato (Google Fonts) |

---

## Structure de la page (top → bottom)

### 1. Navigation fixe
- Logo / nom "Bello Canto" à gauche
- Liens ancrés : Menu · Commander · Nous trouver
- Bouton CTA "Commander" mis en évidence

### 2. Hero
- Image de fond pleine largeur (pizza / ambiance italienne)
- Titre : **Bello Canto**
- Accroche : *"L'Italie dans chaque bouchée"* (à personnaliser)
- Bouton : "Voir le menu" → scroll vers section menu

### 3. Notre histoire
- Section courte (2-3 phrases) à personnaliser
- Placeholder : ambiance artisanale, passion, ingrédients frais

### 4. Menu
- Deux onglets cliquables : **Les Crème Fraîche** / **Les Spéciales**
- Chaque pizza : nom, ingrédients, prix, bouton "Ajouter au panier"
- Section suppléments en bas

**Les Crème Fraîche** (base crème fraîche) :
- Chèvre Mel — Emmental, miel, chèvre — 12€
- Gorgonzola — Mozzarella, bacon, gorgonzola — 17€
- Parmentière — Jambon, champignons, chèvre, pommes de terre, oignons
- Miaci
- Torréfiée — Emmental, épices
- Sauvagée
- Vaitiane — Pommes de terre
- L'Indiana — Mozzarella, oignons, poulet curry

**Les Spéciales** (base tomate) :
- Georgique — 10€
- Montagnarde — Raclette — 15€
- Italienne — Parmesan — 13€
- Bello Canto — Mozzarella, basilic, cheddar
- Lanza — Tomates cerises, oignons, saumon
- Anchoa — Anchois

> Note : certains ingrédients et prix sont à compléter/vérifier par le propriétaire.

### 5. Commande en ligne
- Panier latéral ou section dédiée
- Récapitulatif des articles sélectionnés + quantités
- Formulaire : nom, téléphone, mode (retrait / livraison), heure souhaitée, commentaire
- Bouton "Confirmer" → génère un message WhatsApp pré-rempli **ou** ouvre un `mailto:` avec récapitulatif

### 6. Informations pratiques
- Adresse, téléphone, email
- Horaires d'ouverture (tableau)
- Carte Google Maps intégrée (iframe)

### 7. Footer
- Copyright © Bello Canto
- Liens réseaux sociaux (Instagram, Facebook — placeholders)

---

## Commande en ligne — détail fonctionnel

Pas de backend. Le bouton "Confirmer" construit une URL WhatsApp :

```
https://wa.me/<NUMERO>?text=<COMMANDE_ENCODEE>
```

Format du message généré :
```
🍕 Commande Bello Canto
Nom : [prénom]
Tél : [téléphone]
Mode : Retrait / Livraison
Heure : [heure]

• 1x Chèvre Mel — 12€
• 2x Italienne — 26€

Total : 38€

Commentaire : [texte libre]
```

---

## Fichiers à produire

```
pizzeria/
├── index.html
├── style.css
├── script.js
└── assets/
    ├── logo.png          (placeholder)
    └── hero.jpg          (placeholder)
```

---

## Ce qui reste à compléter par le propriétaire

- Numéro WhatsApp / email de commande
- Adresse exacte et horaires
- Prix et ingrédients manquants sur la carte
- Logo et photos définitives
- Texte "Notre histoire"
