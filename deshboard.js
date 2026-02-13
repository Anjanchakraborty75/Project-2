// Dummy order data
const orders = [
  { id: 1, item: "Kaju Katli", date: "2025-12-20", status: "Delivered" },
  { id: 2, item: "Rasgulla", date: "2025-12-25", status: "Pending" }
];

function loadOrders() {
  const orderList = document.getElementById("orderList");
  orders.forEach(order => {
    const li = document.createElement("li");
    li.textContent = `${order.item} - ${order.date} (${order.status})`;
    orderList.appendChild(li);
  });
}

function logout() {
  alert("You have logged out!");
}

function changePassword() {
  alert("Password change functionality coming soon!");
}

function updateAddress() {
  alert("Address update functionality coming soon!");
}

window.onload = loadOrders;