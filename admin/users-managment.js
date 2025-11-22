// Proteção: precisa do token de admin
const token = localStorage.getItem("adminToken");
if (!token) {
  window.location.href = "index.html";
}

const API = "http://localhost:5000/api";

const usersGrid = document.getElementById("usersGrid");
const searchInput = document.getElementById("search");
const refreshBtn = document.getElementById("refreshBtn");

const modal = document.getElementById("userModal");
const closeModalBtn = document.getElementById("closeModal");
const editForm = document.getElementById("editUserForm");

const modalAvatar = document.getElementById("modalAvatar");
const modalImage = document.getElementById("modalImage");
const modalFullName = document.getElementById("modalFullName");
const modalEmail = document.getElementById("modalEmail");
const modalPhone = document.getElementById("modalPhone");
const modalRole = document.getElementById("modalRole");
const deleteBtn = document.getElementById("deleteUser");

let USERS = [];
let currentId = null;
let newImageFile = null;

async function fetchUsers() {
  const res = await fetch(`${API}/users`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (res.status === 401) {
    alert("Sessão expirada. Faça login novamente.");
    localStorage.removeItem("adminToken");
    location.href = "index.html";
    return;
  }
  const data = await res.json();
  USERS = data;
  renderUsers(USERS);
}

function renderUsers(list) {
  usersGrid.innerHTML = "";
  list.forEach(u => {
    const card = document.createElement("button");
    card.className = "user-card";
    card.type = "button";
    card.innerHTML = `
      <img class="avatar" src="${resolveAvatar(u.profileImage)}" alt="${u.fullName}" />
      <div class="user-meta">
        <h3>${u.fullName}</h3>
        <div class="line">📧 ${u.email}</div>
        <div class="line">📞 ${u.phone}</div>
      </div>
      <span class="badge">${u.role || "user"}</span>
    `;
    card.addEventListener("click", () => openModal(u));
    usersGrid.appendChild(card);
  });
}

function resolveAvatar(path){
  if (!path || path === "default.png") return "http://localhost:5000/uploads/default.png";
  if (path.startsWith("http")) return path;
  return `http://localhost:5000/${path}`;  // agora vai bater certo
}


// Busca
searchInput.addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  const filtered = USERS.filter(u =>
    (u.fullName||"").toLowerCase().includes(q) ||
    (u.email||"").toLowerCase().includes(q) ||
    (u.phone||"").toLowerCase().includes(q)
  );
  renderUsers(filtered);
});

refreshBtn.addEventListener("click", fetchUsers);

// Modal
function openModal(user){
  currentId = user._id;
  newImageFile = null;
  modalAvatar.src = resolveAvatar(user.profileImage);
  modalFullName.value = user.fullName || "";
  modalEmail.value = user.email || "";
  modalPhone.value = user.phone || "";
  modalRole.value = user.role || "user";
  modal.classList.remove("hidden");
}

closeModalBtn.addEventListener("click", ()=> modal.classList.add("hidden"));
modal.addEventListener("click", (e)=> {
  if (e.target === modal) modal.classList.add("hidden");
});

modalImage.addEventListener("change", (e)=>{
  const file = e.target.files[0];
  if (file){
    newImageFile = file;
    const preview = URL.createObjectURL(file);
    modalAvatar.src = preview;
  }
});

// Salvar (PUT /api/users/:id)
editForm.addEventListener("submit", async (e)=>{
  e.preventDefault();
  if (!currentId) return;

  const form = new FormData();
  form.append("fullName", modalFullName.value.trim());
  form.append("email", modalEmail.value.trim());
  form.append("phone", modalPhone.value.trim());
  form.append("role", modalRole.value);
  if (newImageFile) form.append("profileImage", newImageFile);

  const res = await fetch(`${API}/users/${currentId}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
    body: form
  });

  if (!res.ok){
    const err = await res.json().catch(()=>({message:"Erro"}));
    alert(err.message || "Erro ao salvar");
    return;
  }
  modal.classList.add("hidden");
  await fetchUsers();
});

// Excluir (DELETE /api/users/:id)
deleteBtn.addEventListener("click", async ()=>{
  if (!currentId) return;
  if (!confirm("Tem certeza que deseja excluir este usuário?")) return;

  const res = await fetch(`${API}/users/${currentId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` }
  });

  if (!res.ok){
    const err = await res.json().catch(()=>({message:"Erro"}));
    alert(err.message || "Erro ao excluir");
    return;
  }
  modal.classList.add("hidden");
  await fetchUsers();
});

// start
fetchUsers();
