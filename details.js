const product = JSON.parse(localStorage.getItem("buyNowProduct"));

if(product){
  document.getElementById("prodImage").src = product.image;
  document.getElementById("prodName").innerText = product.name;
  document.getElementById("prodPrice").innerText = "Price: " + product.priceText;
}

document.getElementById("orderForm").addEventListener("submit", function(e){
  e.preventDefault();
  
  const quantity = parseInt(document.getElementById("quantity").value, 10);
  
  const order = {
    product: product,
    customerName: document.getElementById("customerName").value,
    customerAddress: document.getElementById("customerAddress").value,
    customerContact: document.getElementById("customerContact").value,
    quantity: quantity,
    totalPrice: product.price * quantity,
    date: new Date().toLocaleString()
  };

  // Get existing orders from localStorage
  let allOrders = JSON.parse(localStorage.getItem("allOrders")) || [];

  // Add new order
  allOrders.push(order);

  // Save back
  localStorage.setItem("allOrders", JSON.stringify(allOrders));

  // Redirect to success page
  window.location.href = "success.html";
});

function viewSummary(){
  window.location.href = "summary.html";
}

let allOrders = JSON.parse(localStorage.getItem("allOrders")) || [];
const orderList = document.getElementById("orderList");

function renderOrders() {
  orderList.innerHTML = "";
  if(allOrders.length === 0){
    orderList.innerHTML = "<p>No orders yet.</p>";
  } else {
    allOrders.forEach((order, index) => {
      const div = document.createElement("div");
      div.classList.add("order-card");
      div.innerHTML = `
        <img src="${order.product.image}" alt="${order.product.name}">
        <p><strong>Product:</strong> ${order.product.name}</p>
        <p><strong>Price:</strong> ${order.product.priceText}</p>
        <p><strong>Quantity:</strong> ${order.quantity}</p>
        <p><strong>Total:</strong> ₹${order.totalPrice.toLocaleString("en-IN")}</p>
        <p><strong>Customer:</strong> ${order.customerName}</p>
        <p><strong>Contact:</strong> ${order.customerContact}</p>
        <p><strong>Address:</strong> ${order.customerAddress}</p>
        <p><strong>Order Date:</strong> ${order.date}</p>
        <button class="cancel-btn">Cancel Order</button>
        <div class="clearfix"></div>
      `;
      const cancelBtn = div.querySelector(".cancel-btn");
      cancelBtn.addEventListener("click", () => cancelOrder(index));
      orderList.appendChild(div);
    });
  }
}

function cancelOrder(index) {
  if(confirm("Are you sure you want to cancel this order?")) {
    allOrders.splice(index, 1);
    localStorage.setItem("allOrders", JSON.stringify(allOrders));
    renderOrders();
  }
}

// Initial render
renderOrders();