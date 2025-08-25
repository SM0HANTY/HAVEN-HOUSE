// Smooth scroll for nav links
document.querySelectorAll('.nav__links a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').slice(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

document.getElementById("scheduleBtn").addEventListener("click", function () {
  alert("Thanks for reaching out! We'll get in touch soon to schedule your call and start designing your dream space.");
});

// Toggle mobile menu
function toggleMenu() {
  document.querySelector('.nav__links').classList.toggle('active');
}

// Scroll-to-top button
const scrollBtn = document.getElementById('scrollTopBtn');
window.onscroll = function () {
  scrollBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
};

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMenu() {
  const dropdown = document.getElementById("menuDropdown");
  dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
}

// Optional: Close menu when clicking outside
window.addEventListener("click", function (e) {
  const menu = document.getElementById("menuDropdown");
  if (!e.target.closest(".menu-wrapper")) {
    menu.style.display = "none";
  }
});

function showLogin() {
  alert("Redirecting to login page...");
  // You can replace this with actual navigation logic
}

function showProfile() {
  alert("Opening user profile...");
  // You can replace this with actual profile logic
}