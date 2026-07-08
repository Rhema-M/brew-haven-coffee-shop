let cart = JSON.parse(localStorage.getItem("cart")) || [];

const buttons = document.querySelectorAll(".add");
const cartList = document.getElementById("cart-items");
const totalEl = document.getElementById("total");

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCart() {
  cartList.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.name} x${item.qty}</span>
      <span>R${item.price * item.qty}</span>
      <button onclick="removeItem(${index})">x</button>
    `;

    cartList.appendChild(li);
  });

  totalEl.textContent = total;
  saveCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.parentElement;
    const name = card.dataset.name;
    const price = parseFloat(card.dataset.price);

    const existing = cart.find(item => item.name === name);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name, price, qty: 1 });
    }

    updateCart();
  });
});

updateCart();