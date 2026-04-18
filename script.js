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
