// Services Carousel Navigation
const servicesGrid = document.querySelector('.services-grid');
const navLeftBtn = document.querySelector('.services-nav:first-of-type .nav-arrow-btn');
const navRightBtn = document.querySelector('.services-nav:last-of-type .nav-arrow-btn');

if (servicesGrid && navLeftBtn && navRightBtn) {
    const scrollAmount = servicesGrid.querySelector('.service-card').offsetWidth + 32; // card width + gap
    const allCards = Array.from(servicesGrid.querySelectorAll('.service-card'));

    // Keep only first 7 cards
    const cardsToShow = allCards.slice(0, 7);
    allCards.forEach((card, index) => {
        if (index >= 7) {
            card.remove();
        }
    });

    navLeftBtn.addEventListener('click', () => {
        const currentScroll = servicesGrid.scrollLeft;
        const maxScroll = servicesGrid.scrollWidth - servicesGrid.clientWidth;

        if (currentScroll <= 0) {
            // Go to end (infinite scroll)
            servicesGrid.scrollTo({
                left: maxScroll,
                behavior: 'smooth'
            });
        } else {
            servicesGrid.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        }
    });

    navRightBtn.addEventListener('click', () => {
        const currentScroll = servicesGrid.scrollLeft;
        const maxScroll = servicesGrid.scrollWidth - servicesGrid.clientWidth;

        if (currentScroll >= maxScroll - 1) {
            // Go to beginning (infinite scroll)
            servicesGrid.scrollTo({
                left: 0,
                behavior: 'smooth'
            });
        } else {
            servicesGrid.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        }
    });
}

// Intersection Observer for Services Section Animation
const servicesSection = document.querySelector('.services-section-container');
const servicesElements = [
    document.querySelector('.services-header-left'),
    document.querySelector('.services-header-right'),
    document.querySelector('.services-grid'),
    document.querySelector('.services-bottom')
];

if (servicesSection && servicesElements.length > 0) {
    // Remove initial animation classes
    servicesElements.forEach(el => {
        if (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        }
    });

    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate elements with delay
                servicesElements.forEach((el, index) => {
                    if (el) {
                        setTimeout(() => {
                            el.style.opacity = '1';
                            el.style.transform = 'translateY(0)';
                        }, index * 150);
                    }
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    observer.observe(servicesSection);
}

// Intersection Observer for About Us Section Animation
const aboutSection = document.querySelector('.about-section-container');
const aboutElements = [
    document.querySelector('.about-header-left')
];

if (aboutSection && aboutElements.length > 0) {
    // Remove initial animation classes
    aboutElements.forEach(el => {
        if (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        }
    });

    const aboutObserverOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate elements with delay
                aboutElements.forEach((el, index) => {
                    if (el) {
                        setTimeout(() => {
                            el.style.opacity = '1';
                            el.style.transform = 'translateY(0)';
                        }, index * 150);
                    }
                });
                aboutObserver.unobserve(entry.target);
            }
        });
    }, aboutObserverOptions);

    aboutObserver.observe(aboutSection);
}

// Intersection Observer for All Sections Animation
const setupSectionAnimations = () => {
    const sectionConfigs = [
        {
            section: '.mission-section-container',
            elements: ['.mission-image', '.mission-content-wrapper'],
            animation: (el, index) => {
                el.style.transform = index === 0 ? 'translateX(-50px)' : 'translateX(50px)';
                el.style.opacity = '0';
                el.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
                return () => {
                    el.style.opacity = '1';
                    el.style.transform = 'translateX(0)';
                };
            }
        },
        {
            section: '.stats-section-container',
            elements: ['.stat-card'],
            animation: (el, index) => {
                el.style.transform = 'translateY(40px)';
                el.style.opacity = '0';
                el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
                return () => {
                    setTimeout(() => {
                        el.style.opacity = '1';
                        el.style.transform = 'translateY(0)';
                    }, index * 100);
                };
            }
        },
        {
            section: '.blog-section-container',
            elements: ['.blog-header', '.blog-card'],
            animation: (el, index) => {
                el.style.transform = 'translateY(30px)';
                el.style.opacity = '0';
                el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
                return () => {
                    setTimeout(() => {
                        el.style.opacity = '1';
                        el.style.transform = 'translateY(0)';
                    }, index * 150);
                };
            }
        },
        {
            section: '.cta-section-container',
            elements: ['.cta-section-content'],
            animation: (el) => {
                el.style.transform = 'scale(0.95)';
                el.style.opacity = '0';
                el.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
                return () => {
                    el.style.opacity = '1';
                    el.style.transform = 'scale(1)';
                };
            }
        },
        {
            section: '.faq-section-container',
            elements: ['.faq-header', '.faq-item'],
            animation: (el, index) => {
                el.style.transform = 'translateY(20px)';
                el.style.opacity = '0';
                el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
                return () => {
                    setTimeout(() => {
                        el.style.opacity = '1';
                        el.style.transform = 'translateY(0)';
                    }, index * 100);
                };
            }
        },
        {
            section: '.footer-container',
            elements: ['.footer-content', '.footer-bottom'],
            animation: (el, index) => {
                el.style.transform = 'translateY(20px)';
                el.style.opacity = '0';
                el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
                return () => {
                    setTimeout(() => {
                        el.style.opacity = '1';
                        el.style.transform = 'translateY(0)';
                    }, index * 200);
                };
            }
        }
    ];

    sectionConfigs.forEach(config => {
        const section = document.querySelector(config.section);
        const elements = config.elements.map(sel => document.querySelector(sel)).filter(el => el);

        if (!section || elements.length === 0) return;

        const activators = elements.map((el, index) => config.animation(el, index));

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    activators.forEach(activate => activate());
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        observer.observe(section);
    });
};

// Initial calls
setupSectionAnimations();

// Navbar scroll visibility
const navbar = document.querySelector('.navbar');
let lastScrollY = 0;

if (navbar) {
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY < lastScrollY) {
            navbar.classList.add('visible');
        } else if (currentScrollY > lastScrollY && currentScrollY > 50) {
            navbar.classList.remove('visible');
        }

        lastScrollY = currentScrollY;
    });

    navbar.classList.add('visible');
}

