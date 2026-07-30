const one = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];

const drawer = one('[data-mobile-drawer]');
const drawerOpener = one('[data-drawer-open]');
let previousFocus;

const setDrawer = (open) => {
    if (!drawer) return;
    drawer.hidden = !open;
    drawerOpener?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
        previousFocus = document.activeElement;
        one('[data-drawer-close]', drawer)?.focus();
    } else previousFocus?.focus();
};

drawerOpener?.addEventListener('click', () => setDrawer(true));
one('[data-drawer-close]')?.addEventListener('click', () => setDrawer(false));
drawer?.addEventListener('click', (event) => event.target === drawer && setDrawer(false));

const modal = one('[data-component="modal"]');
const setModal = (open) => {
    if (!modal) return;
    modal.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    (open ? one('[data-modal-close]', modal) : previousFocus)?.focus();
};
all('[data-modal-open]').forEach((button) => button.addEventListener('click', () => {
    previousFocus = button;
    setModal(true);
}));
all('[data-modal-close]').forEach((button) => button.addEventListener('click', () => setModal(false)));

const toast = one('[data-component="toast"]');
all('[data-demo-action]').forEach((button) => button.addEventListener('click', () => {
    if (modal && !modal.hidden) setModal(false);
    if (!toast) return;
    toast.hidden = false;
    window.setTimeout(() => { toast.hidden = true; }, 2400);
}));

all('[role="tab"]').forEach((tab) => tab.addEventListener('click', () => {
    all('[role="tab"]', tab.parentElement).forEach((item) => item.setAttribute('aria-selected', String(item === tab)));
}));

const syncStates = all('[data-sync]');
syncStates.forEach((state) => state.addEventListener('click', () => {
    syncStates.forEach((item) => item.classList.toggle('active', item === state));
    const connection = one('.connection');
    if (connection) {
        const label = state.querySelector('strong').textContent;
        const icon = { Online: 'wifi', Offline: 'wifi_off', Menyinkronkan: 'sync', 'Sinkronisasi gagal': 'sync_problem' }[label];
        connection.replaceChildren(Object.assign(document.createElement('span'), { className: 'material-symbols-rounded', textContent: icon }), document.createTextNode(` ${label}`));
    }
}));

const focusable = (root) => all('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])', root).filter((el) => !el.hidden);
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        if (modal && !modal.hidden) setModal(false);
        else if (drawer && !drawer.hidden) setDrawer(false);
    }
    const activeOverlay = modal && !modal.hidden ? modal : drawer && !drawer.hidden ? drawer : null;
    if (event.key !== 'Tab' || !activeOverlay) return;
    const items = focusable(activeOverlay);
    if (!items.length) return;
    const first = items[0];
    const last = items.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});
