
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', isOpen);
    menuToggle.textContent = isOpen ? '✕' : '☰';
  });

  document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    });
  });
}

const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

// Do not automatically pause background videos.
// This allows the hero and detail videos to play.

const params = new URLSearchParams(window.location.search);

if (params.get('success') === 'true') {
  const form = document.querySelector('form[name="tattoo-inquiry"]');

  if (form) {
    form.innerHTML = `
      <div class="form-success">
        <h2>Thank you.</h2>
        <p>Your inquiry has been submitted successfully.
        I'll be in touch soon.</p>
      </div>
    `;
  }
}
