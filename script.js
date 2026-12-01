const products = {
  gold26: {
    id: "gold26",
    name: "Sticker | m0NESY (Gold) — Major Champion",
    price: 29.90,
    image: "img/gold.png"
  },
  holo26: {
    id: "holo26",
    name: "Sticker | m0NESY (Holo) — Highlights",
    price: 19.90,
    image: "img/holografico.png"
  },
  champ26: {
    id: "champ26",
    name: "Sticker | m0NESY (Glitter) — Edition",
    price: 9.90,
    image: "img/foil.png"
  },
  bud25: {
    id: "bud25",
    name: "Sticker | m0NESY — Career Paper",
    price: 7.90,
    image: "img/papel.png"
  }
};

let cart = JSON.parse(localStorage.getItem("monesyCart") || "[]");
const $ = (selector) => document.querySelector(selector);
const money = (value) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function saveCart() {
  localStorage.setItem("monesyCart", JSON.stringify(cart));
  renderCart();
}

function addToCart(id) {
  const found = cart.find(item => item.id === id);
  if (found) found.quantity += 1;
  else cart.push({ ...products[id], quantity: 1 });
  saveCart();
  openCart();
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(product => product.id !== id);
  saveCart();
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  $("#cartCount").textContent = count;
  $("#drawerCount").textContent = `(${count})`;
  $("#cartTotal").textContent = money(total);
  $("#checkoutBtn").disabled = cart.length === 0;

  if (!cart.length) {
    $("#cartItems").innerHTML = '<p class="empty-cart">Seu carrinho de stickers está vazio.</p>';
    return;
  }

  $("#cartItems").innerHTML = cart.map(item => `
    <article class="cart-item">
      <img src="${item.image || products[item.id]?.image || ''}" alt="${item.name}" class="cart-item-thumb">
      <div>
        <h3>${item.name}</h3>
        <p>${money(item.price)} / un.</p>
        <div class="quantity-controls">
          <button data-action="minus" data-id="${item.id}" aria-label="Diminuir quantidade">−</button>
          <span>${item.quantity}</span>
          <button data-action="plus" data-id="${item.id}" aria-label="Aumentar quantidade">+</button>
          <button class="remove-item" data-action="remove" data-id="${item.id}">Remover</button>
        </div>
      </div>
      <strong class="cart-item-price">${money(item.price * item.quantity)}</strong>
    </article>
  `).join("");
}

function openCart() {
  $("#cartDrawer").classList.add("open");
  $("#drawerBackdrop").classList.add("open");
  $("#cartDrawer").setAttribute("aria-hidden", "false");
}

function closeCart() {
  $("#cartDrawer").classList.remove("open");
  $("#drawerBackdrop").classList.remove("open");
  $("#cartDrawer").setAttribute("aria-hidden", "true");
}

function showModal(title, message) {
  $("#modalTitle").textContent = title;
  $("#modalMessage").textContent = message;
  $("#successModal").classList.add("open");
}

function closeModal() {
  $("#successModal").classList.remove("open");
}

document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => addToCart(button.dataset.id));
});

$("#cartItems").addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const { id, action } = button.dataset;
  if (action === "plus") changeQuantity(id, 1);
  if (action === "minus") changeQuantity(id, -1);
  if (action === "remove") removeItem(id);
});

$("#openCart").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
$("#drawerBackdrop").addEventListener("click", closeCart);
$("#clearCart").addEventListener("click", () => { cart = []; saveCart(); });

$("#checkoutBtn").addEventListener("click", () => {
  if (!cart.length) return;
  const quantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  cart = [];
  saveCart();
  closeCart();
  showModal("Pedido Simulado!", `Sua demonstração foi concluída. ${quantity} sticker(s) registrado(s) nesta simulação escolar.`);
});

$("#closeModal").addEventListener("click", closeModal);
$("#continueShopping").addEventListener("click", closeModal);
$("#successModal").addEventListener("click", event => {
  if (event.target === $("#successModal")) closeModal();
});

$("#menuToggle").addEventListener("click", () => {
  const open = $("#navLinks").classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(open));
});

document.querySelectorAll("#navLinks a").forEach(link => link.addEventListener("click", () => {
  $("#navLinks").classList.remove("open");
  $("#menuToggle").setAttribute("aria-expanded", "false");
}));

$("#contactForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const feedback = $("#formFeedback");
  const payload = Object.fromEntries(new FormData(form).entries());

  if (payload.name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) || payload.message.trim().length < 5) {
    feedback.textContent = "Confira os campos: preencha nome, e-mail válido e mensagem.";
    feedback.style.color = "#ff8888";
    return;
  }

  feedback.textContent = "Enviando mensagem...";
  feedback.style.color = "var(--hltv-blue-hover)";

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Não foi possível enviar.");
    form.reset();
    feedback.textContent = "Mensagem salva com sucesso no banco de dados!";
    feedback.style.color = "var(--hltv-green)";
    showModal("Mensagem Enviada!", "Obrigado pelo contato. Sua mensagem foi armazenada no banco de dados do projeto.");
  } catch (error) {
    feedback.textContent = "Não foi possível conectar ao servidor. Inicie o projeto com npm start.";
    feedback.style.color = "#ff8888";
  }
});

renderCart();