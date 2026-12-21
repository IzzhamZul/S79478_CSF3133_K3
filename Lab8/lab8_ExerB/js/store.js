// Cart: badge counter, modal with total, toast for each item
var cart = [];
var toast = new bootstrap.Toast(document.getElementById("cartToast"), { delay: 2000 });

function showCart() {
  var list = document.getElementById("cartList");
  var count = 0;
  var total = 0;
  list.innerHTML = "";
  cart.forEach(function (item) {
    count += item.qty;
    total += item.qty * item.price;
    var li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = item.name + " x " + item.qty + " = RM " + (item.qty * item.price).toFixed(2);
    list.appendChild(li);
  });
  if (cart.length === 0) {
    list.innerHTML = '<li class="list-group-item">Your cart is empty.</li>';
  }
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = total.toFixed(2);
}

document.querySelectorAll(".add-to-cart").forEach(function (btn) {
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    var name = btn.dataset.name;
    var found = cart.find(function (i) { return i.name === name; });
    if (found) {
      found.qty++;
    } else {
      cart.push({ name: name, price: Number(btn.dataset.price), qty: 1 });
    }
    showCart();
    document.getElementById("toastBody").textContent = name + " added to cart.";
    toast.show();
  });
});

showCart();