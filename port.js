/* ============================================
   EFFET DE FRAPPE (TYPING)
   ============================================ */
const roles = [
    'Développeur Web',
    'Full-stack ASP.NET Core',
    'Front-end JavaScript',
    'Étudiant en Développement d Applications Internet et Intranet (DA2I)'
];

const typedEl = document.getElementById('typed');
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
    const current = roles[roleIndex];

    if (!deleting) {
        typedEl.textContent = current.slice(0, ++charIndex);
        if (charIndex === current.length) {
            deleting = true;
            setTimeout(typeLoop, 1800); // pause avant d'effacer
            return;
        }
    } else {
        typedEl.textContent = current.slice(0, --charIndex);
        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }
    setTimeout(typeLoop, deleting ? 40 : 90);
}
typeLoop();

/* ============================================
   NAVIGATION MOBILE
   ============================================ */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

/* ============================================
   NAVBAR AU SCROLL
   ============================================ */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        navbar.style.background = 'rgba(10, 22, 18, 0.95)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 22, 18, 0.8)';
        navbar.style.boxShadow = 'none';
    }
});

/* ============================================
   ANIMATIONS AU SCROLL (fade-in)
   ============================================ */
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

/* ============================================
   BARRES DE PROGRESSION ANIMÉES
   ============================================ */
const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.width = entry.target.dataset.level + '%';
            barObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.4 });

document.querySelectorAll('.skill-fill').forEach(el => barObserver.observe(el));

/* ============================================
   BOUTON FLOTTANT RETOUR EN HAUT
   ============================================ */
const floatTop = document.getElementById('floatTop');

window.addEventListener('scroll', () => {
    floatTop.classList.toggle('show', window.pageYOffset > 400);
});

floatTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================
   FORMULAIRE DE CONTACT
   ============================================ */
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('.form-submit');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '✓ Message envoyé !';
    submitBtn.style.background = 'linear-gradient(135deg, #84cc16 0%, #34d399 100%)';

    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
        contactForm.reset();
    }, 3000);
});

/* ============================================
   LIEN ACTIF SELON LA SECTION VISIBLE
   ============================================ */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const updateActiveLink = () => {
    const scrollPos = window.pageYOffset + 150;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            navItems.forEach(item => {
                item.style.color = '';
                if (item.getAttribute('href') === `#${id}`) {
                    item.style.color = 'var(--accent)';
                }
            });
        }
    });
};

window.addEventListener('scroll', updateActiveLink);
updateActiveLink();