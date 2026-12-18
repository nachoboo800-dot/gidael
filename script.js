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

/* ----- 초기상담 문의 양식 -----
   받는 곳: 구글 Apps Script 웹 앱 주소(apps-script/Code.gs를 배포해 받은 주소)를 아래에 넣는다.
   비어 있으면 보내지 않고 전화·오픈톡을 안내한다. */
const INQUIRY_ENDPOINT = 'https://script.google.com/macros/s/AKfycby6Ol5HnDb9rUcU4Ql48Nj5sB0MiHlrq7pMC4rTg_tLqnsWPdil7WrM0iUijwinbGK8/exec';
(function () {
    const form = document.getElementById('inquiry-form');
    if (!form) return;
    const status = form.querySelector('.inquiry-status');
    const btn = form.querySelector('button[type="submit"]');
    const MSG = {
        ko: { ok: '문의가 접수되었습니다. 영업일 하루 안에 연락드리겠습니다.', fail: '보내지 못했습니다. 전화(010-2931-0939)나 카카오 오픈톡으로 연락해 주세요.', off: '온라인 접수를 준비하고 있습니다. 전화(010-2931-0939)나 카카오 오픈톡으로 연락해 주세요.' },
        en: { ok: 'Your enquiry has been received. We will contact you within one business day.', fail: 'Could not send. Please call +82-10-2931-0939 or use Kakao OpenTalk.', off: 'Online enquiries are being set up. Please call +82-10-2931-0939 or use Kakao OpenTalk.' }
    };
    const say = (key, isError) => {
        status.textContent = (MSG[document.documentElement.lang] || MSG.ko)[key];
        status.classList.toggle('is-error', !!isError);
    };
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!form.reportValidity()) return;
        const data = new FormData(form);
        if (data.get('website')) return; // 사람 눈에 안 보이는 칸이 채워졌으면 자동 프로그램
        if (!INQUIRY_ENDPOINT) return say('off', true);
        btn.disabled = true;
        try {
            // Apps Script는 다른 사이트의 응답 읽기를 막으므로(no-cors) 전송 성공 여부만 안다
            await fetch(INQUIRY_ENDPOINT, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(data) });
            form.reset();
            say('ok');
        } catch (err) {
            say('fail', true);
        } finally {
            btn.disabled = false;
        }
    });
})();

/* ----- 제품 미리보기 (프로토타입 · 가상 데이터, 아무것도 저장·전송하지 않음) ----- */
(function () {
    const root = document.getElementById('preview');
    if (!root) return;
    const $ = (id) => document.getElementById(id);
    const en = () => document.documentElement.lang === 'en';
    // 가상의 예시 척도와 점수. 실제 검사·규준이 아니다.
    const SCALES = [
        { ko: '주의 집중', en: 'Attention', raw: 14, t: 68 },
        { ko: '정서 조절', en: 'Emotion regulation', raw: 9, t: 55 },
        { ko: '실행 기능', en: 'Executive function', raw: 17, t: 72 }
    ];
    const CUT = 65;
    let ran = false, plan = null;

    function drawRaw() {
        $('pv-raw').innerHTML = SCALES.map(s => `<li><span>${en() ? s.en : s.ko}</span><span>${en() ? 'raw' : '원점수'} ${s.raw}</span></li>`).join('');
    }
    function drawResult() {
        if (!ran) return;
        $('pv-bars').innerHTML = SCALES.map(s => `<div class="pv-bar${s.t >= CUT ? ' is-high' : ''}"><span>${en() ? s.en : s.ko}</span><i><b data-w="${s.t}"></b></i><span>T ${s.t}</span></div>`).join('');
        requestAnimationFrame(() => $('pv-bars').querySelectorAll('b').forEach(b => { b.style.width = b.dataset.w + '%'; }));
        const high = SCALES.filter(s => s.t >= CUT).map(s => en() ? s.en.toLowerCase() : s.ko);
        $('pv-draft').textContent = en()
            ? `Scores for ${high.join(' and ')} are above the sample cut-off (T ${CUT}). The draft suggests checking everyday difficulties in these areas at interview. Diagnosis and sign-off remain with the clinician.`
            : `${high.join(', ')} 점수가 예시 기준(T ${CUT})보다 높습니다. 초안은 이 영역의 일상 어려움을 면담에서 확인해 볼 것을 제안합니다. 진단과 서명은 임상가가 합니다.`;
        if (!$('pv-report').hidden) drawReport();
    }
    function drawReport() {
        $('pv-report').hidden = false;
        $('pv-report').innerHTML = en()
            ? '<strong>Report draft (sample)</strong>Scores, interpretation draft and the reviewer record are assembled into one document. Signed by: clinician.'
            : '<strong>보고서 초안 (예시)</strong>점수표, 해석 초안, 검수 기록이 한 문서로 묶였습니다. 서명: 임상가.';
    }
    $('pv-run').addEventListener('click', () => { ran = true; $('pv-result').hidden = false; drawResult(); });
    $('pv-review').addEventListener('change', (e) => { $('pv-make').disabled = !e.target.checked; if (!e.target.checked) $('pv-report').hidden = true; });
    $('pv-make').addEventListener('click', drawReport);

    const TIPS = {
        start: { ko: ['자료만 펴 놓기', '첫 문장 한 줄만 쓰기', '5분 타이머 맞추기'], en: ['Just open the materials', 'Write only the first line', 'Set a 5-minute timer'] },
        time: { ko: ['오늘 비는 10분 한 칸 고르기', '그 칸에 할 가장 작은 조각 정하기', '끝나면 다음 칸 예약하기'], en: ['Pick one free 10-minute slot today', 'Choose the smallest piece for that slot', 'Book the next slot when done'] },
        perfect: { ko: ['"초안이면 충분"이라고 적어 두기', '고치지 않고 끝까지 한 번 가기', '고칠 곳 3개만 표시하기'], en: ['Note down "a rough draft is enough"', 'Go through once without editing', 'Mark only three things to fix'] }
    };
    function drawPlan() {
        if (!plan) return;
        const box = $('pv-plan'); box.hidden = false; box.textContent = '';
        const one = document.createElement('div'); one.className = 'pv-one';
        const st = document.createElement('strong'); st.textContent = en() ? 'One thing for today' : '오늘 할 한 가지';
        one.append(st, document.createTextNode(en() ? `The first 5 minutes of “${plan.task}”` : `「${plan.task}」의 첫 5분`)); // 입력값은 글자로만 넣는다
        const ol = document.createElement('ol');
        TIPS[plan.block][en() ? 'en' : 'ko'].forEach(t => { const li = document.createElement('li'); li.textContent = t; ol.append(li); });
        const p = document.createElement('p'); p.className = 'pv-small';
        p.textContent = en() ? 'In the product, this record carries over to the next session.' : '제품에서는 이 기록이 다음 회기·다음 학습으로 이어집니다.';
        box.append(one, ol, p);
    }
    $('pv-coach').addEventListener('submit', (e) => {
        e.preventDefault();
        plan = { task: $('pv-task').value.trim() || (en() ? 'the report I keep postponing' : '미뤄 둔 보고서'), block: $('pv-block').value };
        drawPlan();
    });

    const tabs = [...root.querySelectorAll('[role="tab"]')];
    function pick(tab, focus) {
        tabs.forEach(t => { const on = t === tab; t.classList.toggle('active', on); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; $(t.getAttribute('aria-controls')).hidden = !on; });
        if (focus) tab.focus();
    }
    tabs.forEach((t, i) => {
        t.addEventListener('click', () => pick(t));
        t.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') pick(tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length], true); });
    });
    // 언어를 바꾸면 미리보기 안의 글도 다시 그린다
    new MutationObserver(() => { drawRaw(); drawResult(); drawPlan(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    drawRaw();
})();
