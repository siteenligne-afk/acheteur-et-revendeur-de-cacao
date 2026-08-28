/* =========================================================
   MICHEL MARÉCHAL — ACHAT & REVENTE DE CACAO
   script.js
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     1. Coordonnées de contact centralisées
     --------------------------------------------------------- */
  const WHATSAPP_NUMBER = '33685575009'; // format international, sans "+" ni espaces
  const WHATSAPP_MESSAGE = "Bonjour Michel Maréchal, je vous contacte concernant votre activité d'achat et de revente de cacao.";

  /* ---------------------------------------------------------
     2. Gestion des boutons WhatsApp (lien prérempli)
     --------------------------------------------------------- */
  function buildWhatsAppLink(number, message){
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }

  const whatsappLink = buildWhatsAppLink(WHATSAPP_NUMBER, WHATSAPP_MESSAGE);

  document.querySelectorAll('a[href*="wa.me"]').forEach((btn) => {
    btn.setAttribute('href', whatsappLink);
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener');
  });

  /* ---------------------------------------------------------
     3. Menu mobile
     --------------------------------------------------------- */
  const burger = document.getElementById('burger');
  const mainNav = document.getElementById('main-nav');

  if (burger && mainNav) {
    burger.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      burger.classList.toggle('active', isOpen);
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Ferme le menu mobile après un clic sur un lien
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        burger.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------------------------------------------------------
     4. En-tête : effet au défilement (fond plus opaque)
     --------------------------------------------------------- */
  const header = document.getElementById('site-header');
  const onScrollHeader = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  };
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* ---------------------------------------------------------
     5. Défilement fluide vers les sections (ancres internes)
     --------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight + 1;

      window.scrollTo({
        top,
        behavior: 'smooth'
      });
    });
  });

  /* ---------------------------------------------------------
     6. Animations légères au défilement (IntersectionObserver)
     --------------------------------------------------------- */
  const revealElements = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window && revealElements.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Repli : si IntersectionObserver n'est pas supporté, on affiche directement
    revealElements.forEach((el) => el.classList.add('in-view'));
  }

  /* ---------------------------------------------------------
     7. Mise en surbrillance du lien de navigation actif
     --------------------------------------------------------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { threshold: 0.4 });

    sections.forEach((section) => navObserver.observe(section));
  }

});
