 async function loadDashboard() {
  try {
    // 🔹 Busca dados reais do backend
    const res = await fetch("http://localhost:5000/api/dashboard/stats");
    const data = await res.json();

    document.getElementById("clients-count").textContent = data.clients || 0;
    document.getElementById("admins-count").textContent = data.admins || 0;
    document.getElementById("reservations-count").textContent = data.reservations || 0;

    // Proteção de rota no frontend
const token = localStorage.getItem("adminToken");

// Se não existir token, manda para login
if (!token) {
  window.location.href = "index.html"; // ajuste o caminho
}

    // 🔹 Gráfico de visitas reais
const labels = data.visits.map(v => "Mês " + v._id);
const values = data.visits.map(v => v.count);

const ctx1 = document.getElementById('visitsChart').getContext('2d');
new Chart(ctx1, {
  type: 'line',
  data: {
    labels,
    datasets: [{
      label: 'Visits',
      data: values,
      borderColor: '#2d89ef',
      backgroundColor: 'rgba(45,137,239,0.2)',
      fill: true,
      tension: 0.3
    }]
  }
});


    // 🔹 Gráfico de usuários
    const ctx2 = document.getElementById('usersChart').getContext('2d');
    new Chart(ctx2, {
      type: 'doughnut',
      data: {
        labels: ['Logged in users', 'Visitors', 'With reservation'],
        datasets: [{
          data: [data.admins || 0, data.clients || 0, data.reservations || 0],
          backgroundColor: ['#1d3557','#457b9d','#a8dadc']
        }]
      }
    });

  } catch (err) {
    console.error("Erro ao carregar dashboard:", err);
  }
}
// Função de logout
document.querySelector(".logout-btn").addEventListener("click", () => {
  // Remove o token salvo
  localStorage.removeItem("token");

  // Redireciona para a página de login
  window.location.href = "index.html"; // altere para o caminho certo do seu login
});

loadDashboard();
