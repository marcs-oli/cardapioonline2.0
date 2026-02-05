/* =============================
   DADOS DO CARDÁPIO
============================= */
const MENU = [
  { id:1, name:"Pizza Calabresa", desc:"Queijo + calabresa", price:39.99, img:"", cat:"pizzas", size:true },
  { id:2, name:"Pizza Frango", desc:"Frango + catupiry", price:32, img:"https://img.freepik.com/fotos-gratis/pizza-de-frango_144627-24388.jpg", cat:"pizzas", size:true },
  { id:3, name:"Hambúrguer Artesanal", desc:"180g + cheddar", price:22, img:"https://img.freepik.com/fotos-gratis/hamburguer_90220-1063.jpg", cat:"burgers", size:false },
  { id:4, name:"Batata Frita", desc:"Crocante", price:10, img:"https://img.freepik.com/fotos-gratis/batata-frita_144627-21260.jpg", cat:"batatas", size:true },
  { id:5, name:"Coca-Cola", desc:"350ml", price:5, img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_u2C4xXVYxWkC0", cat:"bebidas", size:false },
  { id:6, name:"Sorvete de Baumilha", desc:"Queijo + calabresa", price:39.99, img:"", cat:"sobremesas", size:false }
];

const SIZE_EXTRA_PIZZA = {
  Pequena: 0,
  Média: 5,
  Grande: 10
};

const SIZE_EXTRA_BATATA = {
  "250g": 0,
  "500g": 6,
  "1kg": 12
};


let cart = [];

/* =============================
   RENDER MENU
============================= */
const menuEl = document.getElementById("menu");

function renderMenu(category = null) {
  menuEl.innerHTML = "";

  MENU.filter(item => !category || item.cat === category)
    .forEach(item => {
      menuEl.innerHTML += `
        <div class="card">
          <img src="${item.img}">
          <div class="card-body">
            <h3>${item.name}</h3>
            <p>${item.desc}</p>

            ${item.size ? `
  <select class="size-select" id="size-${item.id}">
    ${item.cat === "batatas" ? `
      <option>250g</option>
      <option>500g</option>
      <option>1kg</option>
    ` : `
      <option>Pequena</option>
      <option>Média</option>
      <option>Grande</option>
    `}
  </select>` : ""}


            <div class="card-footer">
              <strong>R$ ${item.price.toFixed(2)}</strong>
              <button class="add" onclick="addToCart(${item.id})">+</button>
            </div>
          </div>
        </div>
      `;
    });
}

/* =============================
   CARRINHO
============================= */
function addToCart(id) {
  const item = MENU.find(p => p.id === id);
  const size = item.size ? document.getElementById(`size-${id}`).value : null;

  let extra = 0;

  if (item.cat === "batatas" && size) {
    extra = SIZE_EXTRA_BATATA[size];
  } else if (item.cat === "pizzas" && size) {
    extra = SIZE_EXTRA_PIZZA[size];
  }

  cart.push({
    name: item.name,
    size,
    price: item.price + extra,
    obs: "" // observação (vamos usar já já 👇)
  });

  updateCart();
}

function updateCart() {
  const itemsEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  const countEl = document.getElementById("cart-count");

  itemsEl.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    itemsEl.innerHTML += `
  <div class="cart-item">
    <div class="cart-info">
      <span>${item.name} ${item.size ? "(" + item.size + ")" : ""}</span>
      <strong>R$ ${item.price.toFixed(2)}</strong>

      <input
        type="text"
        placeholder="Ex: sem cebola, sem queijo..."
        value="${item.obs}"
        oninput="updateObs(${index}, this.value)"
        class="obs-input"
      >
    </div>

    <button class="remove-btn" onclick="removeItem(${index})">
      ✕
    </button>
  </div>
`;
  });

  totalEl.innerText = "R$ " + total.toFixed(2);
  countEl.innerText = cart.length;
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateObs(index, value) {
  cart[index].obs = value;
}

/* =============================
   CONTROLES
============================= */
function toggleCart() {
  document.getElementById("cart").classList.toggle("hidden");
}

function filterCategory(cat) {
  if (cat === 'allProducts') {
    renderMenu(null);
  } else {
    renderMenu(cat);
  }
}

/* =============================
   WHATSAPP
============================= */
function sendToWhatsApp() {
  if (!cart.length) {
    alert("Carrinho vazio!");
    return;
  }

  let msg = "Olá! Pedido Coco Babaçu:%0A%0A";
  let total = 0;

  cart.forEach(item => {
  msg += `• ${item.name} ${item.size ? "(" + item.size + ")" : ""} - R$ ${item.price}%0A`;
  
  if (item.obs) {
    msg += `   Obs: ${item.obs}%0A`;
  }

  total += item.price;
});

  msg += `%0A*Total: R$ ${total.toFixed(2)}*`;

  window.open(`https://wa.me/5599999999999?text=${msg}`);
}

/* =============================
   INIT
============================= */
renderMenu();
