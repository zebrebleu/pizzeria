// ===== CONFIG =====
const WHATSAPP_NUMBER = '33490340912';

// ===== DONNÉES MENU =====
// Base tomate pour toutes les catégories sauf crème fraîche
const MENU = {
  classiques: [
    { id: 'turinoise',    nom: 'Turinoise',    desc: 'Emmental, jambon',                              prix: 11 },
    { id: 'parmesane',    nom: 'Parmesane',    desc: 'Emmental, jambon, parmesan',                    prix: 11.5 },
    { id: 'royale',       nom: 'Royale',       desc: 'Emmental, jambon, champignons',                 prix: 11.5 },
    { id: 'venitienne',   nom: 'Vénitienne',   desc: 'Emmental, jambon, champignons, mozzarella',     prix: 12.5 },
    { id: 'geronimo',     nom: 'Geronimo',     desc: 'Emmental, jambon, mozzarella',                  prix: 11.5 },
    { id: 'livournaise',  nom: 'Livournaise',  desc: 'Emmental, jambon, champignons, oeuf',           prix: 12.5 },
    { id: 'pisienne',     nom: 'Pisienne',     desc: 'Emmental, lardons, champignons, oeuf',          prix: 12.5 },
    { id: 'colysee',      nom: 'Colysée',      desc: 'Emmental, jambon, chorizo, roquefort',          prix: 12.5 },
    { id: 'chorizo',      nom: 'Chorizo',      desc: 'Emmental, chorizo',                             prix: 11 },
    { id: 'ankara',       nom: 'Ankara',       desc: 'Emmental, viande kébab, oignons',               prix: 12.5 },
  ],
  fromageres: [
    { id: 'fromage',        nom: 'Fromage',        desc: 'Emmental',                                              prix: 10 },
    { id: 'margarita',      nom: 'Margarita',      desc: 'Mozzarella',                                            prix: 10.5 },
    { id: 'quatre-fromages',nom: 'Quatre fromages',desc: 'Emmental, mozzarella, chèvre, roquefort',               prix: 12.5 },
    { id: 'fromagere',      nom: 'Fromagère',      desc: 'Emmental, mozzarella, chèvre, roquefort, reblochon, parmesan', prix: 14.5 },
  ],
  vegetariennes: [
    { id: 'gitane',        nom: 'Gitane',        desc: 'Emmental, aubergines, ail, persil',                                                prix: 11.5 },
    { id: 'palerme',       nom: 'Palerme',       desc: 'Emmental, aubergines, chèvre, basilic',                                            prix: 12.5 },
    { id: 'vegetarienne',  nom: 'Végétarienne',  desc: 'Emmental, champignons, aubergines, poivrons, oignons, tomates cerises, courgettes', prix: 14.5 },
    { id: 'burrata',       nom: 'Burrata',       desc: 'Mozzarella, tomates cerises, burrata, pesto, roquette, vinaigre balsamique, huile d\'olive, basilic', prix: 14 },
  ],
  creme: [
    { id: 'chevre-miel',  nom: 'Chèvre Miel',  desc: 'Emmental, mozzarella, chèvre, miel',                         prix: 12.5 },
    { id: 'gorgonzola',   nom: 'Gorgonzola',   desc: 'Mozzarella, brousse, gorgonzola, jambon cru, noix',          prix: 13 },
    { id: 'ludo',         nom: 'Ludo',         desc: 'Emmental, jambon, champignons, chèvre',                       prix: 12.5 },
    { id: 'parmentiere',  nom: 'Parmentière',  desc: 'Emmental, boeuf haché, pommes de terre, oignons',            prix: 12.5 },
    { id: 'minot',        nom: 'Minot',        desc: 'Emmental, viande kébab, pommes de terre, reblochon',         prix: 12 },
    { id: 'tartiflette',  nom: 'Tartiflette',  desc: 'Emmental, lardons, oignons, reblochon',                      prix: 12.5 },
    { id: 'savoyarde',    nom: 'Savoyarde',    desc: 'Emmental, lardons, pommes de terre, reblochon',              prix: 12 },
    { id: 'vaticane',     nom: 'Vaticane',     desc: 'Emmental, saumon, zeste de citron, ail, ciboulette',         prix: 14.5 },
    { id: 'indiana',      nom: "L'Indiana",    desc: 'Mozzarella, oignons, poulet curry, pommes de terre, sauce indienne', prix: 14 },
  ],
  speciales: [
    { id: 'grecque',      nom: 'Grecque',      desc: 'Emmental, boeuf haché, aubergines',                                          prix: 12.5 },
    { id: 'montagnarde',  nom: 'Montagnarde',  desc: 'Emmental, raclette, pommes de terre, jambon cru',                            prix: 13.5 },
    { id: 'italienne',    nom: 'Italienne',    desc: 'Emmental, lardons, ravioles, parmesan',                                      prix: 13.5 },
    { id: 'burger',       nom: 'Burger',       desc: 'Mozzarella, boeuf haché, cheddar, oignons, pickles, tomates cerises, sauce burger', prix: 14 },
    { id: 'bello-canto',  nom: 'Bello Canto',  desc: 'Emmental, pepperoni, boeuf haché, mozzarella',                              prix: 13.5 },
    { id: 'lonzo',        nom: 'Lonzo',        desc: 'Mozzarella, tomates cerises, roquette, lonzo, vinaigre balsamique, parmesan', prix: 14 },
  ],
  anchois: [
    { id: 'anchois', nom: 'Anchois', desc: 'Anchois, câpres, origan', prix: 11.5 },
  ],
};

// ===== PANIER =====
// Structure : { [pizzaId]: { pizza: {id,nom,desc,prix}, qty: number } }
const panier = {};

function ajouterAuPanier(pizzaId, btn) {
  const pizza = Object.values(MENU).flat().find(p => p.id === pizzaId);
  if (!pizza) return;
  if (panier[pizzaId]) {
    panier[pizzaId].qty += 1;
  } else {
    panier[pizzaId] = { pizza, qty: 1 };
  }
  renderPanier();
  if (btn) {
    btn.classList.add('added', 'pop');
    setTimeout(() => { btn.classList.remove('added', 'pop'); }, 900);
  }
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
        <button class="btn btn--outline pizza-card__btn" onclick="ajouterAuPanier('${pizza.id}', this)">+ Ajouter</button>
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
  renderMenu('classiques'); // tab par défaut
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
