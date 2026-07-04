// =========================================
// 1. RESPONSIVE NAVIGATION MENU
// =========================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Tutup menu otomatis saat salah satu link diklik (khusus mobile)
document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// =========================================
// 2. SMOOTH SCROLLING
// =========================================
// scroll-behavior: smooth sudah diatur di CSS,
// namun ditambahkan juga lewat JS agar lebih konsisten di semua browser.
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Highlight menu aktif sesuai section yang sedang terlihat di layar
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

function highlightActiveLink() {
  let currentId = sections[0].id;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const linkTarget = link.getAttribute('href').replace('#', '');
    link.classList.toggle('active-link', linkTarget === currentId);
  });
}

window.addEventListener('scroll', highlightActiveLink);
highlightActiveLink();

// =========================================
// 3. BACK TO TOP BUTTON
// =========================================
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopBtn.style.display = 'flex';
  } else {
    backToTopBtn.style.display = 'none';
  }
});

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =========================================
// 4. FORM VALIDATION
// =========================================
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formSuccess = document.getElementById('formSuccess');

function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();
  let isValid = true;

  // Reset pesan error & sukses
  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
  formSuccess.textContent = '';

  // Validasi nama
  if (nameInput.value.trim() === '') {
    nameError.textContent = 'Nama tidak boleh kosong.';
    isValid = false;
  }

  // Validasi email
  if (emailInput.value.trim() === '') {
    emailError.textContent = 'Email tidak boleh kosong.';
    isValid = false;
  } else if (!isValidEmail(emailInput.value.trim())) {
    emailError.textContent = 'Email harus valid.';
    isValid = false;
  }

  // Validasi pesan (minimal 10 karakter)
  if (messageInput.value.trim().length < 10) {
    messageError.textContent = 'Pesan minimal 10 karakter.';
    isValid = false;
  }

  if (isValid) {
    formSuccess.textContent = 'Pesan berhasil dikirim. Terima kasih!';
    contactForm.reset();
  }
});