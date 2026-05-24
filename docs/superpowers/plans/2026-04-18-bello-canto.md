# Bello Canto — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construire un site vitrine single-page pour la pizzeria Bello Canto avec menu interactif et commande via WhatsApp.

**Architecture:** Trois fichiers statiques (HTML + CSS + JS) sans dépendances externes sauf Google Fonts. Le JS gère les onglets du menu, le panier en mémoire, et la génération du lien WhatsApp au moment de la confirmation.

**Tech Stack:** HTML5, CSS3 (variables CSS, Flexbox, Grid), JavaScript ES6 vanilla, Google Fonts (Playfair Display + Lato).

---

## Structure des fichiers

```
pizzeria/
├── index.html       — structure complète de la page, toutes les sections
├── style.css        — variables, reset, composants, responsive
├── script.js        — onglets menu, panier, génération WhatsApp
└── assets/
    ├── hero.jpg     — image hero (placeholder Unsplash)
    └── logo.svg     — logo texte SVG généré
```

---

## Données du menu (référence pour toutes les tâches)

```js
// Les Crème Fraîche
{ id: 'chevre-mel',    nom: 'Chèvre Mel',    desc: 'Emmental, miel, chèvre',                         prix: 12 },
{ id: 'gorgonzola',   nom: 'Gorgonzola',    desc: 'Mozzarella, bacon, gorgonzola',                   prix: 17 },
{ id: 'parmentiere',  nom: 'Parmentière',   desc: 'Jambon, champignons, chèvre, pommes de terre, oignons', prix: null },
{ id: 'miaci',        nom: 'Miaci',          desc: 'À compléter',                                     prix: null },
{ id: 'torrefiee',    nom: 'Torréfiée',     desc: 'Emmental, épices',                                prix: null },
{ id: 'sauvagee',     nom: 'Sauvagée',      desc: 'À compléter',                                     prix: null },
{ id: 'vaitiane',     nom: 'Vaitiane',       desc: 'Pommes de terre',                                 prix: null },
{ id: 'indiana',      nom: "L'Indiana",      desc: 'Mozzarella, oignons, poulet curry',               prix: null },

// Les Spéciales
{ id: 'georgique',    nom: 'Georgique',      desc: 'Base tomate, emmental',                           prix: 10 },
{ id: 'montagnarde',  nom: 'Montagnarde',    desc: 'Raclette',                                        prix: 15 },
{ id: 'italienne',    nom: 'Italienne',      desc: 'Parmesan',                                        prix: 13 },
{ id: 'bello-canto',  nom: 'Bello Canto',   desc: 'Mozzarella, basilic, cheddar',                    prix: null },
{ id: 'lanza',        nom: 'Lanza',          desc: 'Tomates cerises, oignons, saumon',                prix: null },
{ id: 'anchoa',       nom: 'Anchoa',         desc: 'Anchois',                                         prix: null },
```

---

### Task 1 : Structure HTML de base

**Files:**
- Create: `index.html`
- Create: `assets/` (dossier vide)

- [ ] **Étape 1 : Créer `index.html` avec la structure complète**

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Bello Canto — Pizzeria</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Lato:wght@300;400;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>

  <!-- NAV -->
  <header class="nav">
    <div class="nav__logo">Bello Canto</div>
    <nav class="nav__links">
      <a href="#menu">Menu</a>
      <a href="#commande">Commander</a>
      <a href="#infos">Nous trouver</a>
      <a href="#commande" class="nav__cta">Commander</a>
    </nav>
    <button class="nav__burger" aria-label="Menu">&#9776;</button>
  </header>

  <!-- HERO -->
  <section class="hero" id="accueil">
    <div class="hero__overlay"></div>
    <div class="hero__content">
      <h1 class="hero__title">Bello Canto</h1>
      <p class="hero__tagline">L'Italie dans chaque bouchée</p>
      <a href="#menu" class="btn btn--primary">Voir le menu</a>
    </div>
  </section>

  <!-- HISTOIRE -->
  <section class="histoire" id="histoire">
    <div class="container">
      <h2 class="section-title">Notre histoire</h2>
      <p class="histoire__text">
        Depuis notre ouverture, Bello Canto s'est imposée comme une adresse incontournable pour les amateurs de vraie pizza. Nos pizzas sont préparées avec des ingrédients frais, soigneusement sélectionnés, et cuites dans un four à pierre traditionnel.
      </p>
    </div>
  </section>

  <!-- MENU -->
  <section class="menu" id="menu">
    <div class="container">
      <h2 class="section-title">Notre carte</h2>
      <div class="menu__tabs">
        <button class="menu__tab menu__tab--active" data-tab="creme">Les Crème Fraîche</button>
        <button class="menu__tab" data-tab="speciales">Les Spéciales</button>
      </div>
      <div class="menu__grid" id="menu-grid">
        <!-- injecté par script.js -->
      </div>
      <div class="menu__supplements">
        <h3>Suppléments à la carte</h3>
        <p>Renseignez-vous auprès de notre équipe pour les suppléments disponibles.</p>
      </div>
    </div>
  </section>

  <!-- COMMANDE -->
  <section class="commande" id="commande">
    <div class="container commande__inner">
      <div class="panier" id="panier">
        <h2 class="section-title">Mon panier</h2>
        <ul class="panier__liste" id="panier-liste">
          <!-- injecté par script.js -->
        </ul>
        <div class="panier__total">
          Total : <strong id="panier-total">0 €</strong>
        </div>
      </div>
      <div class="commande__form-wrap">
        <h2 class="section-title">Commander</h2>
        <form class="commande__form" id="commande-form" novalidate>
          <label for="nom">Prénom *</label>
          <input type="text" id="nom" name="nom" required placeholder="Votre prénom" />

          <label for="tel">Téléphone *</label>
          <input type="tel" id="tel" name="tel" required placeholder="06 00 00 00 00" />

          <label for="mode">Mode *</label>
          <select id="mode" name="mode" required>
            <option value="retrait">Retrait sur place</option>
            <option value="livraison">Livraison</option>
          </select>

          <label for="heure">Heure souhaitée *</label>
          <input type="time" id="heure" name="heure" required />

          <label for="commentaire">Commentaire</label>
          <textarea id="commentaire" name="commentaire" rows="3" placeholder="Allergies, demandes spéciales..."></textarea>

          <button type="submit" class="btn btn--primary btn--full">
            Confirmer via WhatsApp
          </button>
          <p class="commande__note">Vous serez redirigé vers WhatsApp pour finaliser votre commande.</p>
        </form>
      </div>
    </div>
  </section>

  <!-- INFOS -->
  <section class="infos" id="infos">
    <div class="container infos__inner">
      <div class="infos__coordonnees">
        <h2 class="section-title">Nous trouver</h2>
        <p>📍 <strong>Adresse :</strong> À compléter</p>
        <p>📞 <strong>Téléphone :</strong> À compléter</p>
        <p>✉️ <strong>Email :</strong> À compléter</p>
        <h3>Horaires</h3>
        <table class="horaires">
          <tr><td>Lundi – Vendredi</td><td>11h30 – 14h &nbsp;|&nbsp; 18h – 22h</td></tr>
          <tr><td>Samedi</td><td>11h30 – 22h30</td></tr>
          <tr><td>Dimanche</td><td>12h – 21h</td></tr>
        </table>
      </div>
      <div class="infos__map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d0!2d0!3d0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zQWRyZXNzZQ!5e0!3m2!1sfr!2sfr!4v0"
          width="100%" height="300" style="border:0;" allowfullscreen loading="lazy"
          title="Carte Bello Canto">
        </iframe>
      </div>
    </div>
  </section>

  <!-- FOOTER -->
  <footer class="footer">
    <div class="container footer__inner">
      <p class="footer__copy">&copy; 2026 Bello Canto. Tous droits réservés.</p>
      <div class="footer__social">
        <a href="#" aria-label="Instagram">Instagram</a>
        <a href="#" aria-label="Facebook">Facebook</a>
      </div>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>
```

- [ ] **Étape 2 : Créer le dossier `assets/`**

```bash
mkdir -p /c/Users/bapti/pizzeria/assets
```

- [ ] **Étape 3 : Ouvrir `index.html` dans le navigateur et vérifier que la page s'affiche sans erreur console**

Ouvre `index.html` avec un navigateur. La page doit s'afficher (sans style), sans erreur rouge dans la console DevTools (F12).

- [ ] **Étape 4 : Commit**

```bash
cd /c/Users/bapti/pizzeria
git add index.html
git commit -m "feat: structure HTML complète single-page"
```

---

### Task 2 : CSS — variables, reset, typographie, composants

**Files:**
- Create: `style.css`

- [ ] **Étape 1 : Créer `style.css` avec variables et reset**

```css
/* ===== VARIABLES ===== */
:root {
  --rouge:    #8B1A1A;
  --rouge-dark: #6B1414;
  --creme:    #FDF6E3;
  --olive:    #4A5E3A;
  --brun:     #6B3A2A;
  --texte:    #2C2C2C;
  --gris:     #666;
  --blanc:    #ffffff;
  --radius:   8px;
  --shadow:   0 2px 12px rgba(0,0,0,0.08);
  --transition: 0.2s ease;
}

/* ===== RESET ===== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { font-family: 'Lato', sans-serif; color: var(--texte); background: var(--creme); line-height: 1.6; }
img { max-width: 100%; display: block; }
a { text-decoration: none; color: inherit; }
ul { list-style: none; }

/* ===== TYPOGRAPHIE ===== */
h1, h2, h3 { font-family: 'Playfair Display', serif; }
h1 { font-size: clamp(2.5rem, 6vw, 4.5rem); }
h2 { font-size: clamp(1.6rem, 3vw, 2.2rem); }
h3 { font-size: 1.2rem; }

/* ===== LAYOUT ===== */
.container { max-width: 1100px; margin: 0 auto; padding: 0 1.5rem; }
.section-title { color: var(--rouge); margin-bottom: 1.5rem; position: relative; }
.section-title::after {
  content: '';
  display: block;
  width: 50px;
  height: 3px;
  background: var(--brun);
  margin-top: 0.4rem;
}

/* ===== BOUTONS ===== */
.btn {
  display: inline-block;
  padding: 0.75rem 2rem;
  border-radius: var(--radius);
  font-family: 'Lato', sans-serif;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  border: 2px solid transparent;
  transition: background var(--transition), color var(--transition);
}
.btn--primary {
  background: var(--rouge);
  color: var(--blanc);
  border-color: var(--rouge);
}
.btn--primary:hover { background: var(--rouge-dark); border-color: var(--rouge-dark); }
.btn--outline {
  background: transparent;
  color: var(--rouge);
  border-color: var(--rouge);
}
.btn--outline:hover { background: var(--rouge); color: var(--blanc); }
.btn--full { width: 100%; text-align: center; }

/* ===== NAV ===== */
.nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  background: rgba(253, 246, 227, 0.97);
  box-shadow: var(--shadow);
}
.nav__logo { font-family: 'Playfair Display', serif; font-size: 1.4rem; color: var(--rouge); font-weight: 700; }
.nav__links { display: flex; gap: 1.5rem; align-items: center; }
.nav__links a { font-weight: 700; color: var(--texte); transition: color var(--transition); }
.nav__links a:hover { color: var(--rouge); }
.nav__cta { background: var(--rouge); color: var(--blanc) !important; padding: 0.4rem 1.2rem; border-radius: var(--radius); }
.nav__cta:hover { background: var(--rouge-dark); }
.nav__burger { display: none; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--rouge); }

/* ===== HERO ===== */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: url('assets/hero.jpg') center/cover no-repeat;
  background-color: var(--brun);
}
.hero__overlay {
  position: absolute;
  inset: 0;
  background: rgba(30, 10, 5, 0.55);
}
.hero__content { position: relative; z-index: 1; color: var(--blanc); padding: 2rem; }
.hero__title { margin-bottom: 0.5rem; letter-spacing: 0.05em; }
.hero__tagline { font-size: 1.3rem; margin-bottom: 2rem; font-style: italic; opacity: 0.9; }

/* ===== HISTOIRE ===== */
.histoire { padding: 5rem 0; background: var(--blanc); }
.histoire__text { font-size: 1.1rem; max-width: 700px; color: var(--gris); line-height: 1.8; }

/* ===== MENU ===== */
.menu { padding: 5rem 0; background: var(--creme); }
.menu__tabs { display: flex; gap: 1rem; margin-bottom: 2rem; flex-wrap: wrap; }
.menu__tab {
  padding: 0.6rem 1.5rem;
  border: 2px solid var(--rouge);
  border-radius: var(--radius);
  background: transparent;
  color: var(--rouge);
  font-family: 'Lato', sans-serif;
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  transition: background var(--transition), color var(--transition);
}
.menu__tab--active, .menu__tab:hover { background: var(--rouge); color: var(--blanc); }
.menu__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}
.pizza-card {
  background: var(--blanc);
  border-radius: var(--radius);
  padding: 1.25rem;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  transition: transform var(--transition);
}
.pizza-card:hover { transform: translateY(-3px); }
.pizza-card__nom { font-family: 'Playfair Display', serif; font-size: 1.1rem; color: var(--brun); }
.pizza-card__desc { font-size: 0.9rem; color: var(--gris); flex: 1; }
.pizza-card__footer { display: flex; align-items: center; justify-content: space-between; margin-top: 0.5rem; }
.pizza-card__prix { font-weight: 700; color: var(--rouge); font-size: 1rem; }
.pizza-card__btn { font-size: 0.85rem; padding: 0.4rem 1rem; }
.menu__supplements { margin-top: 3rem; padding: 1.5rem; background: var(--blanc); border-radius: var(--radius); border-left: 4px solid var(--brun); }
.menu__supplements h3 { color: var(--brun); margin-bottom: 0.5rem; }

/* ===== COMMANDE ===== */
.commande { padding: 5rem 0; background: var(--blanc); }
.commande__inner { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
.panier { background: var(--creme); border-radius: var(--radius); padding: 1.5rem; position: sticky; top: 5rem; }
.panier__liste { display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 1rem; min-height: 60px; }
.panier__item { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; }
.panier__item-nom { flex: 1; font-weight: 700; }
.panier__item-qty { display: flex; align-items: center; gap: 0.4rem; }
.panier__item-qty button { background: var(--rouge); color: var(--blanc); border: none; width: 22px; height: 22px; border-radius: 50%; cursor: pointer; font-size: 0.9rem; line-height: 1; }
.panier__item-prix { font-weight: 700; color: var(--rouge); min-width: 50px; text-align: right; }
.panier__vide { color: var(--gris); font-style: italic; }
.panier__total { font-size: 1.1rem; font-weight: 700; border-top: 2px solid var(--rouge); padding-top: 0.75rem; text-align: right; }
.commande__form { display: flex; flex-direction: column; gap: 0.75rem; }
.commande__form label { font-weight: 700; font-size: 0.9rem; color: var(--texte); }
.commande__form input,
.commande__form select,
.commande__form textarea {
  padding: 0.6rem 0.9rem;
  border: 1.5px solid #ddd;
  border-radius: var(--radius);
  font-family: 'Lato', sans-serif;
  font-size: 1rem;
  background: var(--creme);
  transition: border-color var(--transition);
}
.commande__form input:focus,
.commande__form select:focus,
.commande__form textarea:focus { outline: none; border-color: var(--rouge); }
.commande__note { font-size: 0.8rem; color: var(--gris); text-align: center; margin-top: 0.25rem; }

/* ===== INFOS ===== */
.infos { padding: 5rem 0; background: var(--creme); }
.infos__inner { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
.infos__coordonnees p { margin-bottom: 0.5rem; }
.horaires { width: 100%; border-collapse: collapse; margin-top: 1rem; }
.horaires td { padding: 0.5rem 0; border-bottom: 1px solid #e0d8c8; }
.horaires td:first-child { font-weight: 700; padding-right: 1rem; }
.infos__map iframe { border-radius: var(--radius); box-shadow: var(--shadow); }

/* ===== FOOTER ===== */
.footer { background: var(--rouge); color: var(--blanc); padding: 2rem 0; }
.footer__inner { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
.footer__social { display: flex; gap: 1rem; }
.footer__social a { opacity: 0.8; font-weight: 700; transition: opacity var(--transition); }
.footer__social a:hover { opacity: 1; }

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .nav__links { display: none; flex-direction: column; position: absolute; top: 100%; left: 0; right: 0; background: var(--creme); padding: 1rem 2rem; box-shadow: var(--shadow); }
  .nav__links.open { display: flex; }
  .nav__burger { display: block; }
  .commande__inner { grid-template-columns: 1fr; }
  .infos__inner { grid-template-columns: 1fr; }
  .footer__inner { flex-direction: column; text-align: center; }
}
```

- [ ] **Étape 2 : Recharger le navigateur et vérifier le rendu**

La page doit être mise en forme : typographies, couleurs, nav fixe visible. Aucune erreur dans la console.

- [ ] **Étape 3 : Commit**

```bash
cd /c/Users/bapti/pizzeria
git add style.css
git commit -m "feat: CSS complet — variables, layout, composants, responsive"
```

---

### Task 3 : JavaScript — onglets menu + rendu des pizzas

**Files:**
- Create: `script.js`

- [ ] **Étape 1 : Créer `script.js` avec les données et le rendu du menu**

```js
// ===== CONFIG =====
const WHATSAPP_NUMBER = '33600000000'; // Remplacer par le numéro réel (sans + ni espaces)

// ===== DONNÉES MENU =====
const MENU = {
  creme: [
    { id: 'chevre-mel',   nom: 'Chèvre Mel',   desc: 'Emmental, miel, chèvre',                              prix: 12 },
    { id: 'gorgonzola',   nom: 'Gorgonzola',   desc: 'Mozzarella, bacon, gorgonzola',                       prix: 17 },
    { id: 'parmentiere',  nom: 'Parmentière',  desc: 'Jambon, champignons, chèvre, pommes de terre, oignons', prix: null },
    { id: 'miaci',        nom: 'Miaci',         desc: 'À compléter',                                         prix: null },
    { id: 'torrefiee',    nom: 'Torréfiée',    desc: 'Emmental, épices',                                    prix: null },
    { id: 'sauvagee',     nom: 'Sauvagée',     desc: 'À compléter',                                         prix: null },
    { id: 'vaitiane',     nom: 'Vaitiane',      desc: 'Pommes de terre',                                     prix: null },
    { id: 'indiana',      nom: "L'Indiana",     desc: 'Mozzarella, oignons, poulet curry',                   prix: null },
  ],
  speciales: [
    { id: 'georgique',   nom: 'Georgique',     desc: 'Base tomate, emmental',            prix: 10 },
    { id: 'montagnarde', nom: 'Montagnarde',   desc: 'Raclette',                         prix: 15 },
    { id: 'italienne',   nom: 'Italienne',     desc: 'Parmesan',                         prix: 13 },
    { id: 'bello-canto', nom: 'Bello Canto',  desc: 'Mozzarella, basilic, cheddar',     prix: null },
    { id: 'lanza',       nom: 'Lanza',         desc: 'Tomates cerises, oignons, saumon', prix: null },
    { id: 'anchoa',      nom: 'Anchoa',        desc: 'Anchois',                          prix: null },
  ],
};

// ===== PANIER =====
// Structure : { [pizzaId]: { pizza: {id,nom,desc,prix}, qty: number } }
const panier = {};

function ajouterAuPanier(pizzaId) {
  const pizza = [...MENU.creme, ...MENU.speciales].find(p => p.id === pizzaId);
  if (!pizza) return;
  if (panier[pizzaId]) {
    panier[pizzaId].qty += 1;
  } else {
    panier[pizzaId] = { pizza, qty: 1 };
  }
  renderPanier();
}

function modifierQty(pizzaId, delta) {
  if (!panier[pizzaId]) return;
  panier[pizzaId].qty += delta;
  if (panier[pizzaId].qty <= 0) delete panier[pizzaId];
  renderPanier();
}

function renderPanier() {
  const liste = document.getElementById('panier-liste');
  const totalEl = document.getElementById('panier-total');
  const items = Object.values(panier);

  if (items.length === 0) {
    liste.innerHTML = '<li class="panier__vide">Votre panier est vide.</li>';
    totalEl.textContent = '0 €';
    return;
  }

  liste.innerHTML = items.map(({ pizza, qty }) => {
    const sousTotal = pizza.prix !== null ? (pizza.prix * qty) + ' €' : '— €';
    return `
      <li class="panier__item">
        <span class="panier__item-nom">${pizza.nom}</span>
        <span class="panier__item-qty">
          <button onclick="modifierQty('${pizza.id}', -1)" aria-label="Retirer">−</button>
          <span>${qty}</span>
          <button onclick="modifierQty('${pizza.id}', 1)" aria-label="Ajouter">+</button>
        </span>
        <span class="panier__item-prix">${sousTotal}</span>
      </li>`;
  }).join('');

  const total = items.reduce((acc, { pizza, qty }) =>
    pizza.prix !== null ? acc + pizza.prix * qty : acc, 0);
  totalEl.textContent = total > 0 ? total + ' €' : '— €';
}

// ===== RENDU MENU =====
function renderMenu(categorie) {
  const grid = document.getElementById('menu-grid');
  grid.innerHTML = MENU[categorie].map(pizza => `
    <div class="pizza-card">
      <div class="pizza-card__nom">${pizza.nom}</div>
      <div class="pizza-card__desc">${pizza.desc}</div>
      <div class="pizza-card__footer">
        <span class="pizza-card__prix">${pizza.prix !== null ? pizza.prix + ' €' : 'Nous consulter'}</span>
        <button class="btn btn--outline pizza-card__btn" onclick="ajouterAuPanier('${pizza.id}')">+ Ajouter</button>
      </div>
    </div>`).join('');
}

// ===== ONGLETS =====
function initTabs() {
  const tabs = document.querySelectorAll('.menu__tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('menu__tab--active'));
      tab.classList.add('menu__tab--active');
      renderMenu(tab.dataset.tab);
    });
  });
  renderMenu('creme'); // tab par défaut
}

// ===== FORMULAIRE WHATSAPP =====
function initForm() {
  const form = document.getElementById('commande-form');
  form.addEventListener('submit', e => {
    e.preventDefault();

    const items = Object.values(panier);
    if (items.length === 0) {
      alert('Votre panier est vide. Ajoutez des pizzas avant de commander.');
      return;
    }

    const nom = document.getElementById('nom').value.trim();
    const tel = document.getElementById('tel').value.trim();
    const mode = document.getElementById('mode').value;
    const heure = document.getElementById('heure').value;
    const commentaire = document.getElementById('commentaire').value.trim();

    if (!nom || !tel || !heure) {
      alert('Merci de remplir tous les champs obligatoires.');
      return;
    }

    const lignes = items.map(({ pizza, qty }) => {
      const sousTotal = pizza.prix !== null ? ` — ${pizza.prix * qty} €` : '';
      return `• ${qty}x ${pizza.nom}${sousTotal}`;
    }).join('\n');

    const total = items.reduce((acc, { pizza, qty }) =>
      pizza.prix !== null ? acc + pizza.prix * qty : acc, 0);

    const modeLabel = mode === 'retrait' ? 'Retrait sur place' : 'Livraison';

    const message = [
      '🍕 Commande Bello Canto',
      `Nom : ${nom}`,
      `Tél : ${tel}`,
      `Mode : ${modeLabel}`,
      `Heure : ${heure}`,
      '',
      lignes,
      '',
      total > 0 ? `Total : ${total} €` : 'Total : À confirmer',
      commentaire ? `\nCommentaire : ${commentaire}` : '',
    ].filter(l => l !== undefined).join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  });
}

// ===== NAV BURGER MOBILE =====
function initBurger() {
  const burger = document.querySelector('.nav__burger');
  const links = document.querySelector('.nav__links');
  burger.addEventListener('click', () => links.classList.toggle('open'));
  document.querySelectorAll('.nav__links a').forEach(a =>
    a.addEventListener('click', () => links.classList.remove('open'))
  );
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  renderPanier();
  initForm();
  initBurger();
});
```

- [ ] **Étape 2 : Recharger le navigateur et vérifier**

- Les onglets "Les Crème Fraîche" / "Les Spéciales" switchent le contenu
- Le bouton "+ Ajouter" ajoute la pizza au panier
- Les boutons − / + modifient les quantités
- Le total se met à jour en temps réel

- [ ] **Étape 3 : Commit**

```bash
cd /c/Users/bapti/pizzeria
git add script.js
git commit -m "feat: JS menu onglets, panier interactif, génération WhatsApp"
```

---

### Task 4 : Image hero + polissage final

**Files:**
- Create: `assets/hero.jpg`

- [ ] **Étape 1 : Télécharger une image hero libre de droits**

Télécharger une image de pizza depuis Unsplash (exemple : `https://unsplash.com/photos/pizza` → clic droit → Enregistrer sous `assets/hero.jpg`).

Ou utiliser une couleur de fond de secours — le CSS a déjà `background-color: var(--brun)` en fallback si `hero.jpg` n'existe pas encore.

- [ ] **Étape 2 : Vérifier l'image dans le hero**

Recharger la page — l'image doit s'afficher derrière le titre "Bello Canto" avec l'overlay sombre.

- [ ] **Étape 3 : Tester le formulaire WhatsApp**

1. Ajouter 2-3 pizzas au panier
2. Remplir le formulaire (nom, téléphone, heure)
3. Cliquer "Confirmer via WhatsApp"
4. Vérifier que WhatsApp Web s'ouvre avec le bon message pré-rempli

- [ ] **Étape 4 : Tester le responsive mobile**

Ouvrir DevTools (F12) → basculer en vue mobile (iPhone) → vérifier :
- Nav se réduit au burger
- Grille menu passe en colonne
- Panier et formulaire s'empilent verticalement

- [ ] **Étape 5 : Commit final**

```bash
cd /c/Users/bapti/pizzeria
git add assets/
git commit -m "feat: image hero, vérification responsive et WhatsApp"
```

---

## Ce qui reste à personnaliser par le propriétaire

Ouvrir `script.js` ligne 2 et remplacer `WHATSAPP_NUMBER` par le vrai numéro.
Ouvrir `index.html` et remplacer les blocs marqués "À compléter" :
- Adresse, téléphone, email (section `#infos`)
- URL Google Maps (iframe src)
- Texte "Notre histoire"
- Prix et ingrédients manquants (dans `script.js`, tableau `MENU`)
- Logo et photo hero définitifs dans `assets/`
- Liens Instagram / Facebook (footer)
