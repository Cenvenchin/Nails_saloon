document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initServiceCards();
    initCarousel();
    initFullscreenModal();
    initActiveNav();
});

function initMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    if (!mobileMenu || !navMenu) return;

    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
        navMenu.classList.toggle('open');
    });

    navMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            navMenu.classList.remove('open');
        });
    });
}

function initServiceCards() {
    const cards = document.querySelectorAll('.service-card');
    if (!cards.length) return;

    cards.forEach((card) => {
        const btn = card.querySelector('.service-btn');
        const img = card.querySelector('img');

        card.addEventListener('mouseenter', () => {
            card.classList.add('is-hovered');
            if (img) img.style.transform = 'scale(1.08)';
        });

        card.addEventListener('mouseleave', () => {
            card.classList.remove('is-hovered');
            if (img) img.style.transform = 'scale(1)';
        });

        card.addEventListener('click', (e) => {
            if (e.target.closest('.service-btn')) return;
            if (btn) btn.click();
        });
    });
}

function initCarousel() {
    const track = document.getElementById('carousel-track');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const currentEl = document.getElementById('carousel-current');
    const totalEl = document.getElementById('carousel-total');
    const progressBar = document.getElementById('carousel-progress-bar');

    if (!track || !btnPrev || !btnNext) return;

    let currentIndex = 0;

    const getItems = () => track.querySelectorAll('.portfolio-item');

    const getMaxIndex = () => Math.max(0, getItems().length - 1);

    const updateCounter = () => {
        const items = getItems();
        const total = items.length;

        if (currentEl) currentEl.textContent = String(currentIndex + 1);
        if (totalEl) totalEl.textContent = String(total);

        if (progressBar && total > 0) {
            progressBar.style.width = `${((currentIndex + 1) / total) * 100}%`;
        }
    };

    const updateCarousel = () => {
        const items = getItems();
        const maxIndex = getMaxIndex();

        if (currentIndex > maxIndex) currentIndex = maxIndex;

        if (items.length > 0) {
            const itemWidth = items[0].getBoundingClientRect().width;
            const gap = parseFloat(getComputedStyle(track).gap) || 28;
            track.style.transform = `translateX(-${currentIndex * (itemWidth + gap)}px)`;
        }

        updateCounter();
    };

    btnNext.addEventListener('click', () => {
        const maxIndex = getMaxIndex();
        currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
        updateCarousel();
    });

    btnPrev.addEventListener('click', () => {
        const maxIndex = getMaxIndex();
        currentIndex = currentIndex > 0 ? currentIndex - 1 : maxIndex;
        updateCarousel();
    });

    window.addEventListener('resize', updateCarousel);
    setTimeout(updateCarousel, 150);
}

function initFullscreenModal() {
    const modal = document.getElementById('fullscreen-modal');
    const modalImg = document.getElementById('modal-img');
    const modalClose = document.getElementById('modal-close');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (!modal || !modalImg || !modalClose) return;

    portfolioItems.forEach((item) => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (!img) return;
            modalImg.src = img.src;
            modalImg.alt = img.alt || 'Работа';
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const id = entry.target.getAttribute('id');
                navLinks.forEach((link) => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            });
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
}
