const products = [
  {
    id: "racao-cachorro-premium",
    category: "cachorros",
    name: "Ração Premium para Cães",
    image:
      "https://images.pexels.com/photos/5516287/pexels-photo-5516287.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 89.9,
    shipping: 15.0,
    description:
      "Ração completa para cães adultos com proteínas de alta qualidade e sem corantes artificiais.",
    features: [
      "Fórmula completa para cães adultos",
      "Proteínas de alta qualidade",
      "Sem corantes artificiais",
    ],
  },
  {
    id: "racao-gato-premium",
    category: "gatos",
    name: "Ração Premium para Gatos",
    image:
      "https://images.pexels.com/photos/127028/pexels-photo-127028.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 79.9,
    shipping: 12.0,
    description:
      "Ração balanceada para gatos com sabor salmão, vitaminas essenciais e fácil digestão.",
    features: [
      "Sabor salmão irresistível",
      "Equilíbrio de vitaminas e minerais",
      "Fácil digestão",
    ],
  },
  {
    id: "comedouro-bebedouro-duplo",
    category: "gatos",
    name: "Comedouro E Bebedouro Automático Duplo Para Cães E Gatos",
    price: 99.9,
    image: "images/PRODUTOS/comedouro-gatos1.png",
    shipping: 12.0,
    description:
      "Alimentador automático 2 em 1 para cães e gatos com reservatórios separados para ração e água, ideal para viagens curtas e uso diário.",
    features: [
      "Bebedouro com comedouro alimentador automático",
      "Comprimento x Largura x Altura | 23 cm x 25 cm x 21 cm",
      "Cor | Cinza",
      "Capacidade em volume | 2,2 L",
      "Capacidade em peso | 2,5 kg",
    ],
  },
  {
    id: "comedouro-bebedouro-2em1",
    category: "gatos",
    name: "Comedouro E Bebedouro Automático 2 Em 1 Para Pets",
    price: 28.9,
    image: "images/PRODUTOS/comedouro-gatos.png",
    shipping: 12.0,
    description:
      "Comedouro e bebedouro automático compacto para manter o pet alimentado e hidratado com praticidade.",
    features: [
      "Design 2 em 1 compacto",
      "Ideal para viagem e uso diário",
      "Fácil reposição de água e ração",
    ],
  },
  {
    id: "bebedouro-gato",
    category: "gatos",
    name: "Bebedouro",
    price: 30.5,
    image: "https://via.placeholder.com/300x150?text=Bebedouro",
    shipping: 12.0,
    description:
      "Bebedouro simples e prático para manter água fresca disponível ao seu pet.",
    features: [
      "Funcionamento silencioso",
      "Reservatório fácil de limpar",
      "Ideal para gatos e cães pequenos",
    ],
  },
  {
    id: "porta-racao-gato",
    category: "gatos",
    name: "Porta Ração",
    price: 45.0,
    image: "https://via.placeholder.com/300x150?text=Porta+Racao",
    shipping: 12.0,
    description:
      "Recipiente prático para armazenar ração, mantendo-a seca e protegida do excesso de umidade.",
    features: [
      "Tampa hermética",
      "Material resistente",
      "Ideal para ração seca",
    ],
  },
  {
    id: "racao-premium-gatos",
    category: "gatos",
    name: "Ração Premium",
    price: 120.0,
    image: "https://via.placeholder.com/300x150?text=Racao",
    shipping: 12.0,
    description:
      "Ração premium para pets com ingredientes selecionados, fornecendo energia e sabor de qualidade.",
    features: [
      "Fórmula nutritiva",
      "Textura crocante",
      "Ideal para gatos exigentes",
    ],
  },
  {
    id: "petisco-gato",
    category: "gatos",
    name: "Petisco",
    price: 15.0,
    image: "https://via.placeholder.com/300x150?text=Petisco",
    shipping: 12.0,
    description:
      "Petisco saboroso para gatos, ótimo para treinamento e recompensa durante o dia a dia.",
    features: [
      "Sabor irresistível",
      "Textura crocante",
      "Pequenas porções para controle de peso",
    ],
  },
  {
    id: "coleira-gato",
    category: "gatos",
    name: "Coleira",
    price: 20.0,
    image: "https://via.placeholder.com/300x150?text=Coleira",
    shipping: 12.0,
    description:
      "Coleira leve e ajustável para gatos, confortável e segura para uso diário.",
    features: ["Ajuste rápido", "Material suave", "Design seguro para gatos"],
  },
  {
    id: "medicamento-gato",
    category: "gatos",
    name: "Medicamento",
    price: 55.0,
    image: "https://via.placeholder.com/300x150?text=Medicamento",
    shipping: 12.0,
    description:
      "Medicamento básico para tratamentos comuns, indicado para cuidados pontuais do pet.",
    features: ["Uso fácil", "Dose recomendada", "Para cuidados de rotina"],
  },
  {
    id: "antipulgas-gato",
    category: "gatos",
    name: "Antipulgas",
    price: 35.0,
    image: "https://via.placeholder.com/300x150?text=Antipulgas",
    shipping: 12.0,
    description:
      "Proteção antipulgas para manter seu pet livre de parasitas com eficácia prolongada.",
    features: ["Ação rápida", "Proteção contínua", "Fácil aplicação"],
  },
  {
    id: "brinquedo-gato",
    category: "gatos",
    name: "Brinquedo",
    price: 18.0,
    image: "https://via.placeholder.com/300x150?text=Brinquedo",
    shipping: 12.0,
    description:
      "Brinquedo divertido para gatos, que estimula brincadeira e atividade física.",
    features: [
      "Material seguro",
      "Estimula a atividade",
      "Ideal para uso diário",
    ],
  },
  {
    id: "shampoo-gato",
    category: "gatos",
    name: "Shampoo",
    price: 22.0,
    image: "https://via.placeholder.com/300x150?text=Shampoo",
    shipping: 12.0,
    description:
      "Shampoo suave para gatos, limpando sem irritar a pele sensível do seu pet.",
    features: [
      "Fórmula delicada",
      "Aroma suave",
      "Seguro para peles sensíveis",
    ],
  },
  {
    id: "shampoo-cachorro",
    category: "higiene",
    name: "Shampoo Neutro para Cães",
    image:
      "https://images.pexels.com/photos/714616/pexels-photo-714616.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 25.9,
    shipping: 10.0,
    description:
      "Shampoo neutro hidratante para cães, ideal para pelagens sensíveis e limpesa diária.",
    features: [
      "Fórmula suave e hidratante",
      "Aroma leve",
      "Seguro para peles sensíveis",
    ],
  },
  {
    id: "perfume-gato",
    category: "higiene",
    name: "Perfume Floral para Gatos",
    image:
      "https://images.pexels.com/photos/208984/pexels-photo-208984.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 19.9,
    shipping: 8.0,
    description:
      "Perfume floral delicado para gatos, conferindo aroma suave e fresco na pelagem.",
    features: [
      "Fragrância delicada",
      "Fórmula sem álcool",
      "Seguro para animais",
    ],
  },
  {
    id: "brinquedo-passaros-madeira",
    category: "pássaros",
    name: "Brinquedo de Madeira para Pássaros",
    image:
      "https://images.pexels.com/photos/617278/pexels-photo-617278.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 39.9,
    shipping: 10.0,
    description:
      "Brinquedo de madeira para pássaros, perfeito para estimular o bico e o corpo.",
    features: [
      "Design colorido e seguro",
      "Ajuda a estimular o bico",
      "Material resistente",
    ],
  },
  {
    id: "kit-aquario-iniciante",
    category: "peixes",
    name: "Kit Iniciante para Aquário",
    image:
      "https://images.pexels.com/photos/208984/pexels-photo-208984.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 149.9,
    shipping: 20.0,
    description:
      "Kit completo para montar um aquário inicial com filtro silencioso e luz LED.",
    features: [
      "Filtro silencioso",
      "Led colorido",
      "Capacidade para até 30 litros",
    ],
  },
  {
    id: "coleira-cachorro-ajustavel",
    category: "raças",
    name: "Coleira Ajustável para Cães",
    image:
      "https://images.pexels.com/photos/356378/pexels-photo-356378.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 45.9,
    shipping: 10.0,
    description:
      "Coleira ajustável para cães com material resistente e acabamento confortável.",
    features: [
      "Ajustável para diferentes tamanhos",
      "Cores vibrantes",
      "Material resistente e confortável",
    ],
  },
  {
    id: "caminha-cachorro-1",
    category: "conforto",
    name: "Caminha Macia para Cães A",
    image: "images/PRODUTOS/caminha-cachorro.jpg",
    price: 99.9,
    shipping: 18.0,
    description:
      "Caminha macia para cães com tecido acolchoado e design ergonômico.",
    features: ["Tecido acolchoado", "Lavar à máquina", "Design anatômico"],
  },
  {
    id: "caminha-cachorro-2",
    category: "conforto",
    name: "Caminha Macia para Cães A",
    image: "images/PRODUTOS/caminha-cachorro-1.jpg",
    price: 99.9,
    shipping: 18.0,
    description:
      "Caminha confortável para cães com material durável e lavável.",
    features: ["Tecido acolchoado", "Lavar à máquina", "Design anatômico"],
  },
  {
    id: "caminha-gato",
    category: "conforto",
    name: "Caminha Macia para Gatos",
    image:
      "https://images.pexels.com/photos/1170986/pexels-photo-1170986.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 99.9,
    shipping: 18.0,
    description:
      "Caminha aconchegante para gatos, ideal para descanso e sonecas.",
    features: ["Tecido acolchoado", "Lavar à máquina", "Design anatômico"],
  },
  {
    id: "comedouro-multipes",
    category: "outros pets",
    name: "Comedouro Automático para Pequenos Pets",
    image:
      "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 129.9,
    shipping: 18.0,
    description:
      "Comedouro automático programável ideal para hamsters e coelhos, com limpeza fácil.",
    features: [
      "Porções programáveis",
      "Ideal para hamsters e coelhos",
      "Fácil de limpar",
    ],
  },
  {
    id: "brinquedo-interativo-cachorro",
    category: "lazer",
    name: "Brinquedo Interativo para Cães",
    image:
      "https://images.pexels.com/photos/46024/pexels-photo-46024.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 49.9,
    shipping: 12.0,
    description:
      "Brinquedo interativo para cães, feito para estimular o raciocínio e a brincadeira.",
    features: [
      "Estimula o raciocínio",
      "Ideal para cães ativos",
      "Durável e lavável",
    ],
  },
  {
    id: "saco-coleta-fezes",
    category: "jardim",
    name: "Saco para Coleta de Fezes",
    image:
      "https://images.pexels.com/photos/733416/pexels-photo-733416.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 19.9,
    shipping: 8.0,
    description:
      "Saco biodegradável para coleta de fezes, resistente e prático para passeios.",
    features: [
      "Biodegradável",
      "Dispensador portátil",
      "Resistente a vazamentos",
    ],
  },
  {
    id: "casa-gato-arranhador",
    category: "casa",
    name: "Casa para Gatos com Arranhador",
    image:
      "https://images.pexels.com/photos/1170986/pexels-photo-1170986.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 249.9,
    shipping: 28.0,
    description:
      "Casa para gatos com arranhador integrado, oferecendo descanso e diversão em um só produto.",
    features: [
      "Arranhador integrado",
      "Fácil montagem",
      "Perfeito para ambientes internos",
    ],
  },
  {
    id: "piscina-inflavel-pets",
    category: "piscina",
    name: "Piscina Inflável para Pets",
    image:
      "https://images.pexels.com/photos/6775562/pexels-photo-6775562.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 139.9,
    shipping: 20.0,
    description:
      "Piscina inflável para pets, ideal para refrescar cães e pequenos animais nos dias de calor.",
    features: [
      "Material resistente",
      "Use em áreas externas",
      "Fácil de encher e drenar",
    ],
  },
  {
    id: "arranhador-gato",
    category: "outros pets",
    name: "Arranhador para Gatos",
    image:
      "https://images.pexels.com/photos/1170986/pexels-photo-1170986.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 69.9,
    shipping: 14.0,
    description:
      "Arranhador para gatos com design moderno, ideal para preservar móveis e manter as unhas em forma.",
    features: [
      "Perfeito para gatos de todas as idades",
      "Protege móveis",
      "Design moderno",
    ],
  },
];

const categories = [
  "todos",
  "cachorros",
  "gatos",
  "pássaros",
  "peixes",
  "outros pets",
  "higiene",
  "alimentação",
  "saúde",
  "conforto",
  "lazer",
  "casa",
  "jardim",
  "piscina",
  "raças",
];

let cart = [];

function formatPrice(value) {
  return value.toFixed(2).replace(".", ",");
}

function renderCategories() {
  const buttonsContainer = document.getElementById("category-buttons");
  buttonsContainer.innerHTML = "";

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.textContent =
      category === "todos"
        ? "Todos"
        : category.charAt(0).toUpperCase() + category.slice(1);
    button.dataset.category = category;
    button.className = category === "todos" ? "active" : "";
    button.onclick = () => {
      document
        .querySelectorAll(".category-filter button")
        .forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      renderProducts(category);
    };
    buttonsContainer.appendChild(button);
  });
}

function renderProducts(filter) {
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";

  const filteredProducts =
    filter === "todos"
      ? products
      : products.filter((product) => product.category === filter);

  filteredProducts.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <div class="product-card-content">
        <h3>${product.name}</h3>
        <p class="product-description">${product.description || ""}</p>
        <p>${product.features.slice(0, 2).join(" • ")}</p>
        <ul class="product-features">
          ${product.features.map((feature) => `<li>${feature}</li>`).join("")}
        </ul>
        <div class="product-footer">
          <div class="info-row">
            <span>Preço</span>
            <strong>R$ ${formatPrice(product.price)}</strong>
          </div>
          <div class="info-row">
            <span>Frete</span>
            <strong>R$ ${formatPrice(product.shipping)}</strong>
          </div>
          <button class="buy-now" onclick="buyNow('${product.id}')">Comprar Agora</button>
          <button class="add-cart" onclick="addToCart('${product.id}')">Continuar Comprando</button>
        </div>
      </div>
    `;
    productList.appendChild(card);
  });
}

function updateCartDisplay() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cart-count").textContent = totalItems;
  document.getElementById("cart-count-modal").textContent = totalItems;
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartDisplay();
  showToast(`Produto adicionado: ${product.name}`);
}

function buyNow(productId) {
  addToCart(productId);
  openCart();
}

function renderCart() {
  const cartItemsContainer = document.getElementById("cart-items");
  const totalElement = document.getElementById("modal-total");
  const shippingElement = document.getElementById("cart-shipping");

  cartItemsContainer.innerHTML = "";
  let total = 0;
  let shippingTotal = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Seu carrinho está vazio.</p>";
  }

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    shippingTotal += item.shipping * item.quantity;

    const card = document.createElement("div");
    card.className = "cart-item";
    card.innerHTML = `
      <strong>${item.name}</strong>
      <p>${item.quantity} x R$ ${formatPrice(item.price)}</p>
      <p>Frete: R$ ${formatPrice(item.shipping)} cada</p>
      <div class="cart-item-controls">
        <span>Subtotal: R$ ${formatPrice(itemTotal)}</span>
        <div>
          <button onclick="decreaseQuantity('${item.id}')">-</button>
          <button onclick="increaseQuantity('${item.id}')">+</button>
          <button onclick="removeFromCart('${item.id}')">Remover</button>
        </div>
      </div>
    `;
    cartItemsContainer.appendChild(card);
  });

  totalElement.textContent = formatPrice(total + shippingTotal);
  shippingElement.textContent = formatPrice(shippingTotal);
}

function openCart() {
  renderCart();
  document.getElementById("cart-modal-overlay").classList.remove("hidden");
}

function closeCart(event) {
  if (event && event.target.id === "cart-modal-overlay") {
    document.getElementById("cart-modal-overlay").classList.add("hidden");
  } else if (!event) {
    document.getElementById("cart-modal-overlay").classList.add("hidden");
  }
}

function increaseQuantity(productId) {
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;
  item.quantity += 1;
  updateCartDisplay();
  renderCart();
}

function decreaseQuantity(productId) {
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;
  if (item.quantity > 1) {
    item.quantity -= 1;
  } else {
    cart = cart.filter((entry) => entry.id !== productId);
  }
  updateCartDisplay();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter((entry) => entry.id !== productId);
  updateCartDisplay();
  renderCart();
}

function checkoutCart() {
  if (cart.length === 0) {
    showToast("Seu carrinho está vazio.");
    return;
  }

  cart = [];
  updateCartDisplay();
  renderCart();
  showToast("Compra finalizada com sucesso!");
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

window.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderProducts("todos");
  updateCartDisplay();
});
