/* 마음 글 목록: 대상별 거르기. JS가 꺼져 있으면 버튼이 숨고 글은 모두 보인다. 주소 ?for=부모 로 바로 거를 수 있다. */
(() => {
    const group = document.querySelector('.post-filter');
    if (!group) return;
    const btns = group.querySelectorAll('[data-audience]');
    const cards = document.querySelectorAll('.post-grid .post-card');
    const empty = document.querySelector('.post-empty');
    const status = document.querySelector('[data-post-count]');

    function apply(value, push) {
        if (![...btns].some(b => b.dataset.audience === value)) value = 'all';
        let shown = 0;
        btns.forEach(b => {
            const on = b.dataset.audience === value;
            b.classList.toggle('active', on);
            b.setAttribute('aria-pressed', String(on));
        });
        cards.forEach(c => {
            const show = value === 'all' || c.dataset.audience === value;
            c.hidden = !show;
            if (show) shown++;
        });
        if (empty) empty.hidden = shown > 0;
        if (status) status.textContent = `${value === 'all' ? '전체' : value} 글 ${shown}편`;
        if (push) {
            const url = new URL(location.href);
            if (value === 'all') url.searchParams.delete('for'); else url.searchParams.set('for', value);
            history.replaceState(null, '', url);
        }
    }

    btns.forEach(b => b.addEventListener('click', () => apply(b.dataset.audience, true)));
    apply(new URLSearchParams(location.search).get('for') || 'all', false);
})();
