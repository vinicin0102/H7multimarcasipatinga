/**
 * H7 Multimarcas — Main JavaScript
 * Vanilla JS • No dependencies • Production quality
 * 
 * All configurable data is centralized in H7_CONFIG below.
 * To update WhatsApp, Instagram, vehicles, or addresses, 
 * simply edit the values in this object.
 */

// ==========================================================================
// CONFIGURATION — EASILY EDITABLE
// ==========================================================================
const H7_CONFIG = {
    whatsapp: '5531985554080',
    whatsappMessage: 'Olá! Vi o site da H7 Multimarcas e gostaria de conhecer os veículos disponíveis.',
    instagram: 'https://www.instagram.com/h7multimarcasipatinga/#',
    endereco: '[INSERIR ENDEREÇO DA H7]',
    mapsLink: '#',
    veiculos: [
        {
            imagem: 'img/veiculo01.png',
            marca: 'SUV Premium',
            modelo: 'Exemplo de Veículo',
            ano: '2024/2024',
            km: 'Sob consulta',
            cambio: 'Automático',
            preco: 'Sob consulta'
        },
        {
            imagem: 'img/veiculo02.png',
            marca: 'Sedan Executivo',
            modelo: 'Exemplo de Veículo',
            ano: '2023/2024',
            km: 'Sob consulta',
            cambio: 'Automático',
            preco: 'Sob consulta'
        },
        {
            imagem: 'img/veiculo03.png',
            marca: 'Hatch Esportivo',
            modelo: 'Exemplo de Veículo',
            ano: '2023/2023',
            km: 'Sob consulta',
            cambio: 'Manual',
            preco: 'Sob consulta'
        }
    ]
};


// ==========================================================================
// MAIN APPLICATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {

    // ——————————————————————————————————————————————————————
    // DOM REFERENCES
    // ——————————————————————————————————————————————————————
    const header       = document.getElementById('header');
    const hamburger    = document.getElementById('hamburger');
    const nav          = document.getElementById('nav');
    const navLinks     = document.querySelectorAll('.header__nav-link');
    const veiculosGrid = document.getElementById('veiculos-grid');
    const footerYear   = document.getElementById('footer-year');
    const whatsappFloat = document.getElementById('whatsapp-float');
    const sections     = document.querySelectorAll('section[id]');


    // ——————————————————————————————————————————————————————
    // 1. HEADER SCROLL EFFECT
    // ——————————————————————————————————————————————————————
    const handleHeaderScroll = () => {
        if (!header) return;
        if (window.scrollY > 60) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
    };
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll(); // Initialize


    // ——————————————————————————————————————————————————————
    // 2. MOBILE MENU
    // ——————————————————————————————————————————————————————
    const openMenu = () => {
        if (!hamburger || !nav) return;
        hamburger.classList.add('hamburger--active');
        hamburger.setAttribute('aria-expanded', 'true');
        nav.classList.add('nav--open');
        document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        if (!hamburger || !nav) return;
        hamburger.classList.remove('hamburger--active');
        hamburger.setAttribute('aria-expanded', 'false');
        nav.classList.remove('nav--open');
        document.body.style.overflow = '';
    };

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            nav.classList.contains('nav--open') ? closeMenu() : openMenu();
        });
    }

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (nav && nav.classList.contains('nav--open')) {
            if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
                closeMenu();
            }
        }
    });


    // ——————————————————————————————————————————————————————
    // 3. SMOOTH SCROLLING
    // ——————————————————————————————————————————————————————
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                closeMenu();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });


    // ——————————————————————————————————————————————————————
    // 4. SCROLL ANIMATIONS (Intersection Observer)
    // ——————————————————————————————————————————————————————
    const animObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.12
    });

    const observeAnimations = (scope = document) => {
        scope.querySelectorAll('.fade-in, .slide-left, .slide-right').forEach(el => {
            animObserver.observe(el);
        });
    };
    observeAnimations();


    // ——————————————————————————————————————————————————————
    // 5. WHATSAPP INTEGRATION
    // ——————————————————————————————————————————————————————
    const openWhatsApp = (customMessage = null) => {
        const msg = customMessage || H7_CONFIG.whatsappMessage;
        const url = `https://wa.me/${H7_CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
        window.open(url, '_blank');
    };

    // Attach to all WhatsApp buttons (using event delegation on document)
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-whatsapp');
        if (btn) {
            e.preventDefault();
            const customMsg = btn.getAttribute('data-custom-msg');
            openWhatsApp(customMsg);
        }
    });


    // ——————————————————————————————————————————————————————
    // 6. INSTAGRAM INTEGRATION
    // ——————————————————————————————————————————————————————
    const openInstagram = () => {
        const url = H7_CONFIG.instagram.startsWith('http') ? H7_CONFIG.instagram : `https://instagram.com/${H7_CONFIG.instagram}`;
        window.open(url, '_blank');
    };

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-instagram');
        if (btn) {
            e.preventDefault();
            openInstagram();
        }
    });


    // ——————————————————————————————————————————————————————
    // 7. GOOGLE MAPS INTEGRATION
    // ——————————————————————————————————————————————————————
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-maps');
        if (btn) {
            e.preventDefault();
            if (H7_CONFIG.mapsLink && H7_CONFIG.mapsLink !== '#') {
                window.open(H7_CONFIG.mapsLink, '_blank');
            }
        }
    });


    // ——————————————————————————————————————————————————————
    // 8. VEHICLE CARDS — DYNAMIC RENDERING
    // ——————————————————————————————————————————————————————
    const renderVehicles = () => {
        if (!veiculosGrid) return;

        veiculosGrid.innerHTML = H7_CONFIG.veiculos.map((v, i) => {
            const whatsappMsg = `Olá! Tenho interesse em um dos veículos que vi no site da H7 Multimarcas.`;
            return `
                <div class="vehicle-card fade-in" style="transition-delay: ${i * 0.12}s">
                    <div class="vehicle-card__image-container">
                        <img src="${v.imagem}" 
                             alt="Veículo H7 Multimarcas" 
                             class="vehicle-card__image" 
                             loading="lazy">
                    </div>
                    <div class="vehicle-card__content">
                        <a href="#" class="btn btn--primary btn--full btn-whatsapp" data-custom-msg="${whatsappMsg}">
                            TENHO INTERESSE
                        </a>
                    </div>
                </div>
            `;
        }).join('');

        // Observe new elements for animation
        observeAnimations(veiculosGrid);
    };
    renderVehicles();


    // ——————————————————————————————————————————————————————
    // 9. WHATSAPP FLOATING BUTTON — ENTRANCE
    // ——————————————————————————————————————————————————————
    if (whatsappFloat) {
        setTimeout(() => {
            whatsappFloat.classList.add('whatsapp-float--visible');
        }, 2000);
    }


    // ——————————————————————————————————————————————————————
    // 10. PARALLAX — HERO (subtle, desktop only)
    // ——————————————————————————————————————————————————————
    const heroBgImg = document.querySelector('.hero__bg-img');
    let rafTicking = false;

    const applyParallax = () => {
        if (!heroBgImg || window.innerWidth <= 768) {
            if (heroBgImg) heroBgImg.style.transform = '';
            rafTicking = false;
            return;
        }
        const scrollY = window.scrollY;
        const heroHeight = document.querySelector('.hero')?.offsetHeight || 0;
        if (scrollY <= heroHeight) {
            heroBgImg.style.transform = `translateY(${scrollY * 0.15}px) scale(1.05)`;
        }
        rafTicking = false;
    };

    window.addEventListener('scroll', () => {
        if (!rafTicking) {
            requestAnimationFrame(applyParallax);
            rafTicking = true;
        }
    }, { passive: true });


    // ——————————————————————————————————————————————————————
    // 11. ACTIVE NAV LINK HIGHLIGHT
    // ——————————————————————————————————————————————————————
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    }, {
        root: null,
        rootMargin: '-80px 0px -55% 0px',
        threshold: 0
    });

    sections.forEach(section => navObserver.observe(section));


    // ——————————————————————————————————————————————————————
    // 12. FOOTER YEAR
    // ——————————————————————————————————————————————————————
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }

});
