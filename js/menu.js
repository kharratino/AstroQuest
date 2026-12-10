export function initMenu() { const button = document.querySelector('#menu'), nav = document.querySelector('#nav'), mobile = matchMedia('(max-width:67.99rem)'); function reset() { button.hidden = !mobile.matches; nav.hidden = mobile.matches; button.setAttribute('aria-expanded', 'false'); } reset(); mobile.addEventListener('change', reset); button.addEventListener('click', () => { nav.hidden = !nav.hidden; button.setAttribute('aria-expanded', String(!nav.hidden)); }); document.addEventListener('keydown', e => { if (e.key === 'Escape' && mobile.matches && !nav.hidden) {
    nav.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    button.focus();
} }); }
