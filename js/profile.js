// ===== LOAD USER =====
let user = JSON.parse(localStorage.getItem("user"));

if (user) {
  document.getElementById("userName").textContent = user.name;
  document.getElementById("userEmail").textContent = user.email;

  document.getElementById("skillsOffered").value = user.skillsOffered || "";
  document.getElementById("skillsNeeded").value = user.skillsNeeded || "";
}

// ===== SAVE PROFILE =====
function saveProfile() {
  if (!user) return;

  user.skillsOffered = document.getElementById("skillsOffered").value;
  user.skillsNeeded = document.getElementById("skillsNeeded").value;

  localStorage.setItem("user", JSON.stringify(user));
  alert("Saved!");
}

// ===== LOAD ITEMS =====
const container = document.getElementById("ItemsContainer");

async function loadMyItems() {
  const token = localStorage.getItem("token");

  if (!token) {
    alert("Login first");
    window.location.href = "login.html";
    return;
  }

  const res = await fetch("https://acity-backend.onrender.com/api/listings/my", {
    headers: { Authorization: token }
  });

  const items = await res.json();
  container.innerHTML = "";

  if (!items || items.length === 0) {
    container.innerHTML = "<p>No items</p>";
    return;
  }

  items.forEach(item => {
    container.innerHTML += `
      <div class="card">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <p>${item.category} | ${item.status}</p>
        <button onclick="deleteItem(${item.id})">Delete</button>
        <button onclick="editItem(${item.id})">Edit</button>
      </div>
    `;
  });
}

loadMyItems();

// ===== DELETE ITEM =====
async function deleteItem(id) {
  const token = localStorage.getItem("token");

  if (!confirm("Delete?")) return;

  await fetch(`https://acity-backend.onrender.com/api/listings/${id}`, {
    method: "DELETE",
    headers: { Authorization: token }
  });

  loadMyItems();
}

// ===== EDIT ITEM =====
async function editItem(id) {
  const token = localStorage.getItem("token");

  const title = prompt("New title:");
  const description = prompt("New description:");

  if (!title || !description) return;

  await fetch(`https://acity-backend.onrender.com/api/listings/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: token
    },
    body: JSON.stringify({ title, description })
  });

  loadMyItems();
}