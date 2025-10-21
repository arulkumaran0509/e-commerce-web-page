//search bar product//
function searchProducts() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let cards = document.querySelectorAll(".product-card");

  cards.forEach(card => {
    let title = card.querySelector("h3, h4").innerText.toLowerCase();
    if (title.includes(input)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// 🛒 CART SYSTEM
let cart = [];
let stock = {};

// Step 1: Initialize stock (10 each)
document.querySelectorAll(".product-card").forEach(card => {
  const name = card.querySelector("h3, h4").innerText.trim();
  stock[name] = 10;
  const stockDisplay = document.createElement("p");
  stockDisplay.classList.add("stock-info");
  stockDisplay.innerText = "In Stock: 10";
  card.appendChild(stockDisplay);
});

// Step 2: Render Cart (with Image)
function renderCart() {
  const cartItemsDiv = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const cartCount = document.getElementById("cartCount");

  cartItemsDiv.innerHTML = "";
  let total = 0;
  let totalItems = 0;

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
    cartTotal.innerText = "Total: ₹0";
    cartCount.innerText = "0";
    return;
  }

  cart.forEach(item => {
    total += item.price * item.quantity;
    totalItems += item.quantity;

    let div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-details">
        <span><strong>${item.name}</strong></span>
        <span>${item.priceText} × ${item.quantity}</span>
      </div>
      <button onclick="removeFromCart('${item.name}')">🗑</button>
    `;
    cartItemsDiv.appendChild(div);
  });

  cartTotal.innerText = "Total: ₹" + total.toLocaleString("en-IN");
  cartCount.innerText = totalItems;
}

// Step 3: Add to Cart
function addToCart(productName, productPrice, productPriceText, imageSrc) {
  if (stock[productName] > 0) {
    let existing = cart.find(item => item.name === productName);
    if (existing) {
      existing.quantity++;
    } else {
      cart.push({
        name: productName,
        price: productPrice,
        priceText: productPriceText,
        image: imageSrc,
        quantity: 1
      });
    }
    stock[productName]--;
    updateStockDisplay(productName);
    renderCart();
  } else {
    alert(productName + " is out of stock!");
  }
}

// Step 4: Remove from Cart
function removeFromCart(productName) {
  let index = cart.findIndex(item => item.name === productName);
  if (index !== -1) {
    stock[productName]++;
    cart[index].quantity--;
    if (cart[index].quantity === 0) cart.splice(index, 1);
    updateStockDisplay(productName);
    renderCart();
  }
}

// Step 5: Update Stock Display
function updateStockDisplay(productName) {
  document.querySelectorAll(".product-card").forEach(card => {
    let name = card.querySelector("h3, h4").innerText.trim();
    if (name === productName) {
      const stockInfo = card.querySelector(".stock-info");
      const btn = card.querySelector(".btn-cart");
      stockInfo.innerText = stock[productName] > 0
        ? `In Stock: ${stock[productName]}`
        : "Out of Stock";
      if (stock[productName] === 0) {
        btn.disabled = true;
        btn.style.background = "gray";
        btn.innerText = "Out of Stock";
      } else {
        btn.disabled = false;
        btn.style.background = "rgb(68, 68, 209)";
        btn.innerText = "Add to Cart";
      }
    }
  });
}

//buy now button//

document.querySelectorAll(".btn-buy").forEach(button => {
  button.addEventListener("click", function () {
    let card = this.closest(".product-card");
    let name = card.querySelector("h3,h4").innerText.trim();
    let priceText = card.querySelector("p").innerText.trim();
    let imageSrc = card.querySelector("img").src;
    let priceNum = parseInt(priceText.replace(/\D/g, ''), 10);

    if (stock[name] > 0) {
      // Store selected product in localStorage
      localStorage.setItem("buyNowProduct", JSON.stringify({
        name: name,
        price: priceNum,
        priceText: priceText,
        image: imageSrc
      }));

      // Redirect to Detail page
      window.location.href = "detail.html";
    } else {
      alert(name + " is out of stock!");
    }
  });
});

// Step 6: Attach Add to Cart Buttons
document.querySelectorAll(".btn-cart").forEach(button => {
  button.addEventListener("click", function () {
    let card = this.closest(".product-card");
    let name = card.querySelector("h3,h4").innerText.trim();
    let priceText = card.querySelector("p").innerText.trim();
    let imageSrc = card.querySelector("img").src;
    let priceNum = parseInt(priceText.replace(/\D/g, ''), 10);
    addToCart(name, priceNum, priceText, imageSrc);
  });
});

// Step 7: Sidebar Toggle
function toggleCart() {
  const sidebar = document.getElementById("cartSidebar");
  sidebar.classList.toggle("active");
}

document.getElementById("closeCartBtn").addEventListener("click", () => {
  document.getElementById("cartSidebar").classList.remove("active");
});

// Initial Render
renderCart();


