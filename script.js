// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile menu with body scroll lock
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

function toggleMenu(forceClose = false) {
  const isOpen = forceClose ? false : !navLinks.classList.contains('open');
  navLinks.classList.toggle('open', isOpen);
  burger.setAttribute('aria-expanded', String(isOpen));
  burger.innerHTML = isOpen ? '&#10005;' : '&#9776;';
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

burger.addEventListener('click', () => toggleMenu());
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => toggleMenu(true));
});

// Scroll reveal animation
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.08 });
reveals.forEach(el => observer.observe(el));

// Before & After Slider (supports both mouse & touch)
const baRange = document.getElementById('baRange');
const baBefore = document.getElementById('baBefore');
const baLine = document.getElementById('baLine');

function updateSlider(val) {
  baBefore.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
  baLine.style.left = `${val}%`;
}
baRange.addEventListener('input', (e) => updateSlider(e.target.value));
baRange.addEventListener('change', (e) => updateSlider(e.target.value));

// Gallery Category Filter
const tabBtns = document.querySelectorAll('.tab-btn');
const galItems = document.querySelectorAll('.gal-item');
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    galItems.forEach(item => {
      item.classList.toggle('hidden', cat !== 'all' && item.dataset.cat !== cat);
    });
  });
});

// Booking Form Confirmation
const bookForm = document.getElementById('bookForm');
const popupModal = document.getElementById('popupModal');
const popupMsg = document.getElementById('popupMsg');
document.getElementById('closePopup').addEventListener('click', () => popupModal.classList.remove('active'));

bookForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('cName').value;
  const srv = document.getElementById('cService').value;
  const date = document.getElementById('cDate').value;
  popupMsg.textContent = `Thank you, ${name}! Your VIP reservation for ${srv} on ${date} is confirmed. Our concierge will contact you shortly.`;
  popupModal.classList.add('active');
  bookForm.reset();
});
