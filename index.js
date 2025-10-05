
var nav = document.querySelector("#navmenu");
var container = document.createElement("div");
container.style = "display:flex;gap:10px;align-items:center;margin-left:20px;";
container.innerHTML = `
  <button id="loginBtn" style="background:#16a34a;color:white;border:none;padding:5px 10px;border-radius:5px;cursor:pointer;">Login</button>
  <i class="fas fa-user" style="color:#16a34a;font-size:18px;"></i>
  <i class="fas fa-shopping-cart" style="color:#16a34a;font-size:18px;position:relative;cursor:pointer;">
    <span id="cartCount" style="position:absolute;top:-8px;right:-8px;background:red;color:white;border-radius:50%;padding:2px 6px;font-size:12px;">5</span>
  </i>
`;
nav.appendChild(container);


document.getElementById("loginBtn").onclick = function() {
  alert("Login popup simulated!");
}


var orders = [
  "Aloe Vera x1",
  "Ficus Plant x2",
  "Rose Plant x1",
  "Snake Plant x1",
  "Succulent Pack x1"
];

document.querySelector(".fa-shopping-cart").onclick = function() {
  alert("Your cart:\n" + orders.join("\n"));
}

// 4️⃣ Fake notifications
var messages = [
  "New order: Aloe Vera",
  "User registered: Ali Khan",
  "Order shipped: Ficus",
  "New review: UBFlora Plants"
];

setInterval(function() {
  var msg = messages[Math.floor(Math.random() * messages.length)];
  var notif = document.createElement("div");
  notif.innerText = msg;
  notif.style = `
    position:fixed;bottom:20px;right:20px;
    background:#16a34a;color:white;padding:10px 15px;
    border-radius:5px;box-shadow:0 4px 10px rgba(0,0,0,0.2);
    font-size:14px;opacity:0;transition:0.5s;
  `;
  document.body.appendChild(notif);
  setTimeout(()=> notif.style.opacity = "1", 50);
  setTimeout(()=> { notif.style.opacity = "0"; setTimeout(()=>notif.remove(),500); }, 3000);
}, 5000);
