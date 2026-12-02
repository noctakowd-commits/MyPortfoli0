document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.theme-brand').forEach((brand) => { brand.innerHTML = '<span class="brand-mark">&lt;/&gt;</span> Denn<span class="brand-dot">.</span>'; });
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (toggle && nav) { toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); }); }
  document.querySelectorAll('.site-nav a[href^="#"]').forEach((link) => link.addEventListener('click', () => {
    document.querySelectorAll('.site-nav a').forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
    if (nav) nav.classList.remove('open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }));
  document.querySelectorAll('[data-placeholder-link]').forEach((link) => link.addEventListener('click', (event) => { event.preventDefault(); window.alert('Placeholder link: replace this with the live project or profile URL.'); }));
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const notice = document.querySelector('#form-notice');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let valid = true;
    form.querySelectorAll('.field-error').forEach((error) => { error.textContent = ''; });
    form.querySelectorAll('[required]').forEach((field) => {
      const error = form.querySelector(`[data-error-for="${field.name}"]`);
      if (!field.value.trim()) { valid = false; if (error) error.textContent = 'This field is required.'; }
      else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) { valid = false; if (error) error.textContent = 'Enter a valid email address.'; }
    });
    if (!valid) { notice.textContent = 'Please review the highlighted fields. Nothing has been sent.'; notice.classList.remove('success'); return; }
    notice.textContent = 'Your message passed the browser validation. It has not been sent because no backend or email service is connected yet.'; notice.classList.add('success'); form.reset();
  });
});
