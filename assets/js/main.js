(function () {
  "use strict";

  /** Footer year */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /** Scroll-to-top button */
  const scrollTop = document.getElementById('scroll-top');
  if (scrollTop) {
    const toggle = () => scrollTop.classList.toggle('active', window.scrollY > 300);
    window.addEventListener('scroll', toggle, { passive: true });
    window.addEventListener('load', toggle);
    scrollTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /** Animate on scroll */
  window.addEventListener('load', () => {
    if (window.AOS) AOS.init({ duration: 600, easing: 'ease-in-out', once: true, mirror: false });
  });

  /** Image lightbox */
  if (window.GLightbox) GLightbox({ selector: '.glightbox' });

  /** About page: print / save as PDF */
  const printBtn = document.getElementById('print-resume');
  if (printBtn) printBtn.addEventListener('click', () => window.print());

  /** Contact form: compose a mailto: message (static site, no backend) */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const body = `${d.get('message')}\n\n— ${d.get('name')} (${d.get('email')})`;
      window.location.href =
        'mailto:awaisjavaid93@gmail.com' +
        '?subject=' + encodeURIComponent(d.get('subject')) +
        '&body=' + encodeURIComponent(body);
    });
  }
})();
