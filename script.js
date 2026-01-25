const menuToggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");
const overlay = document.querySelector(".sidebar-overlay");

menuToggle.addEventListener("click", () => {
  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");
});

overlay.addEventListener("click", () => {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
});

document.querySelectorAll(".sidebar a").forEach((link) => {
  link.addEventListener("click", () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".team-card");

  // klik di card
  cards.forEach((card) => {
    card.addEventListener("click", function (e) {
      e.stopPropagation(); // PENTING: biar klik card nggak dianggap klik luar

      const isActive = card.classList.contains("active");

      // tutup semua card
      cards.forEach((c) => c.classList.remove("active"));

      // toggle card ini
      if (!isActive) {
        card.classList.add("active");
      }
    });
  });

  // klik di luar card
  document.addEventListener("click", () => {
    cards.forEach((card) => card.classList.remove("active"));
  });
});
