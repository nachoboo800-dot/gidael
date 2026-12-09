/* ============================================
   기댈언덕 상담센터 & 부설 AI 연구센터 — Interactions
============================================ */

document.addEventListener('DOMContentLoaded', () => {
    if (window.GidaelI18n) window.GidaelI18n.init();

    /* ============================================
       1. MOBILE MENU TOGGLE
    ============================================ */
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileCloseBtn = document.querySelector('.mobile-close-btn');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function openMobileMenu() {
        mobileMenuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
        mobileCloseBtn.focus();
    }

    function closeMobileMenu() {
        if (!mobileMenuOverlay.classList.contains('active')) return;
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.focus();
    }

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileMenu);
    if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', (e) => {
            if (e.target === mobileMenuOverlay) closeMobileMenu();
        });
    }

    /* ============================================
       2. NAVBAR SCROLL EFFECT + ACTIVE LINK
    ============================================ */
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section[id]');

    function updateNavbar() {
        const scrollY = window.scrollY;

        // shadow
        navbar.classList.toggle('is-scrolled', scrollY > 50);
    }

    window.addEventListener('scroll', updateNavbar);
    updateNavbar();

    /* ============================================
       3. FADE-IN ANIMATIONS
    ============================================ */
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, obs) => {
        // 관찰이 실제로 돌 때만 숨김을 켠다(styles.css .reveal) — 스크립트나 관찰이 멈추면 글자는 그대로 보인다
        document.documentElement.classList.add('reveal');
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 카드도 차례로 떠오르게: 형제 순서만큼 조금씩 늦게, 끝나면 표시를 지워 올림 효과와 겹치지 않게
    document.querySelectorAll('.overview-card, .ai-card, .product-card, .service-card, .about-card, .program-item, .story-card, .contact-item, .qr-box, .timeline-year').forEach(el => {
        const i = [...el.parentElement.children].indexOf(el);
        el.style.setProperty('--d', `${Math.min(i, 5) * 70}ms`);
        el.classList.add('fade-in-up');
        el.addEventListener('transitionend', () => { el.classList.remove('fade-in-up', 'visible'); el.style.removeProperty('--d'); }, { once: true });
    });
    document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));

    /* ============================================
       4. SERVICE FILTER
    ============================================ */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const serviceCards = document.querySelectorAll('.service-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;

            filterBtns.forEach(b => {
                b.classList.toggle('active', b === btn);
                b.setAttribute('aria-pressed', b === btn);
            });

            serviceCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.classList.remove('hidden');
                    // re-trigger fade animation smoothly
                    card.style.animation = 'fadeIn 0.4s ease';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    /* ============================================
       5. MODAL OPEN / CLOSE
    ============================================ */
    const modalTriggers = document.querySelectorAll('[data-modal]');
    const modals = document.querySelectorAll('.modal');

    // 팝업 뒤 화면을 비활성화해 Tab 이동이 팝업 안에 머물게 한다
    const behindModal = document.querySelectorAll('.navbar, main, .footer, .scroll-top');
    let modalOpener = null;

    function openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        modalOpener = document.activeElement;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        behindModal.forEach(el => { el.inert = true; });
        modal.querySelector('.modal-close').focus();
    }

    function closeModal(modal) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        behindModal.forEach(el => { el.inert = false; });
        if (modalOpener) modalOpener.focus();
    }

    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(trigger.dataset.modal);
        });
    });

    modals.forEach(modal => {
        const backdrop = modal.querySelector('.modal-backdrop');
        const closeBtn = modal.querySelector('.modal-close');

        if (backdrop) backdrop.addEventListener('click', () => closeModal(modal));
        if (closeBtn) closeBtn.addEventListener('click', () => closeModal(modal));
    });

    // ESC key closes any open modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) closeModal(activeModal);
            closeMobileMenu();
        }
    });

    /* ============================================
       6. TABS (used inside modals)
    ============================================ */
    document.querySelectorAll('[data-tabs]').forEach(tabsEl => {
        const tabBtns = tabsEl.querySelectorAll('.tab-btn');
        const panels = tabsEl.querySelectorAll('.tab-panel');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.dataset.tab;

                tabBtns.forEach(b => {
                    b.classList.toggle('active', b === btn);
                    b.setAttribute('aria-selected', b === btn);
                });

                panels.forEach(p => {
                    p.classList.toggle('active', p.dataset.panel === target);
                });
            });
        });
    });

    /* ============================================
       7. TIMELINE ACCORDION (year-by-year)
    ============================================ */
    const yearBtns = document.querySelectorAll('.timeline-year-btn');

    yearBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const parent = btn.closest('.timeline-year');
            const list = parent.querySelector('.timeline-list');
            const isOpen = list.classList.contains('active');

            // allow multiple open at once; toggle just this one
            if (isOpen) {
                list.classList.remove('active');
                parent.classList.remove('open');
                btn.classList.remove('active');
            } else {
                list.classList.add('active');
                parent.classList.add('open');
                btn.classList.add('active');
            }
            btn.setAttribute('aria-expanded', !isOpen);
        });
    });

    // mark the initially open year as "open"
    document.querySelectorAll('.timeline-list.active').forEach(list => {
        const parent = list.closest('.timeline-year');
        if (parent) {
            parent.classList.add('open');
            const btn = parent.querySelector('.timeline-year-btn');
            if (btn) btn.classList.add('active');
        }
    });

    /* ============================================
       8. SCROLL TO TOP BUTTON
    ============================================ */
    const scrollTopBtn = document.querySelector('.scroll-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    const scrollBehavior = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: scrollBehavior() });
    });

    /* ============================================
       9. SMOOTH SCROLL FOR NAV LINKS (offset for fixed navbar)
    ============================================ */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href.length < 2) return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();
            const navHeight = navbar.offsetHeight;
            const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight + 1;

            window.scrollTo({ top: targetPos, behavior: scrollBehavior() });
        });
    });

});
