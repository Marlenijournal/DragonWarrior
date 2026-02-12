// ===== Main App Controller =====
document.addEventListener('DOMContentLoaded', () => {
    // Render all sections
    renderHero();
    renderAbout();
    renderCourses();
    renderGallery();
    renderFooter();

    // Apply saved language
    setLanguage(currentLang);

    // Init features
    initNavbar();
    initMobileMenu();
    initScrollReveal();
    initLightbox();
    initCounters();
    initLangToggle();
    initActiveNav();
});

// ===== Navbar Scroll Effect =====
function initNavbar() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 80) {
            navbar.classList.add('bg-dragon-black/95', 'backdrop-blur-xl', 'shadow-lg', 'shadow-black/20');
            navbar.classList.remove('bg-transparent');
        } else {
            navbar.classList.remove('bg-dragon-black/95', 'backdrop-blur-xl', 'shadow-lg', 'shadow-black/20');
            navbar.classList.add('bg-transparent');
        }

        lastScroll = currentScroll;
    });
}

// ===== Mobile Menu =====
function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
        btn.classList.toggle('menu-open');
    });

    // Close menu on link click
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.add('hidden');
            btn.classList.remove('menu-open');
        });
    });
}

// ===== Scroll Reveal (Intersection Observer) =====
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
        observer.observe(el);
    });
}

// ===== Lightbox =====
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const closeBtn = document.getElementById('lightbox-close');

    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeLightbox();
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });
}

// ===== Animated Counters =====
function initCounters() {
    const counters = document.querySelectorAll('.counter');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;

                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.ceil(current) + '+';
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + '+';
                    }
                };

                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));
}

// ===== Language Toggle =====
function initLangToggle() {
    const btn = document.getElementById('lang-toggle');
    btn.addEventListener('click', () => {
        toggleLanguage();
        // Re-render sections to update dynamic content
        renderHero();
        renderAbout();
        renderCourses();
        renderGallery();
        renderFooter();
        // Re-init scroll reveal for new elements
        initScrollReveal();
        initCounters();
    });
}

// ===== Active Nav Highlight =====
function initActiveNav() {
    const sections = document.querySelectorAll('section, footer');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' });

    sections.forEach(s => observer.observe(s));
}
