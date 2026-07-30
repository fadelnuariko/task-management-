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

const entryTabs = all('[data-entry-tab]');
entryTabs.forEach((tab) => tab.addEventListener('click', () => {
    const type = tab.dataset.entryTab;
    all('[data-persona-type]').forEach((persona) => {
        persona.hidden = persona.dataset.personaType !== type;
    });
}));

const assignmentDialog = one('[data-assignment-dialog]');
all('[data-reason-open]').forEach((button) => button.addEventListener('click', () => {
    if (!assignmentDialog) return;
    previousFocus = button;
    one('[data-reason-action]', assignmentDialog).textContent = button.dataset.reasonOpen;
    assignmentDialog.hidden = false;
    document.body.style.overflow = 'hidden';
    one('textarea', assignmentDialog)?.focus();
}));
all('[data-reason-close]').forEach((button) => button.addEventListener('click', () => {
    assignmentDialog.hidden = true;
    document.body.style.overflow = '';
    previousFocus?.focus();
}));
const showAssignmentFeedback = (message) => {
    const feedback = one('[data-assignment-feedback]');
    if (!feedback) return;
    feedback.textContent = message;
    feedback.hidden = false;
};
all('[data-assign-action]').forEach((button) => button.addEventListener('click', () => {
    const owner = one('[data-owner]', button.closest('.inbox-card'));
    const value = button.dataset.assignAction === 'Klaim' ? 'Raka Pratama' : `${button.dataset.assignAction} · simulasi`;
    if (owner) owner.textContent = value;
    showAssignmentFeedback(`${button.dataset.assignAction} berhasil disimulasikan. Owner aktif: ${value}.`);
}));
one('[data-reason-confirm]')?.addEventListener('click', () => {
    const reason = one('textarea', assignmentDialog)?.value.trim();
    if (!reason) {
        one('textarea', assignmentDialog)?.setAttribute('aria-invalid', 'true');
        one('textarea', assignmentDialog)?.focus();
        return;
    }
    showAssignmentFeedback(`${one('[data-reason-action]', assignmentDialog).textContent} dikonfirmasi dengan alasan.`);
    assignmentDialog.hidden = true;
    document.body.style.overflow = '';
});

const taskFilter = one('[data-task-filter]');
taskFilter?.addEventListener('input', () => {
    const query = taskFilter.value.toLowerCase().trim();
    all('.task-table tbody tr,.task-mobile-card').forEach((item) => {
        item.hidden = !item.textContent.toLowerCase().includes(query);
    });
});
one('[data-bulk-select-all]')?.addEventListener('change', (event) => {
    const checked = event.currentTarget.checked;
    const rows = all('.task-table tbody input[type="checkbox"]');
    rows.forEach((input) => { input.checked = checked; });
    const count = one('.bulk-bar span');
    if (count) count.textContent = `${checked ? rows.length : 0} dipilih`;
});
one('[data-sort-tasks]')?.addEventListener('click', (event) => {
    const body = one('.task-table tbody');
    if (body) [...body.children].reverse().forEach((row) => body.append(row));
    event.currentTarget.textContent = event.currentTarget.textContent.includes('terdekat') ? 'Urutkan: SLA terjauh' : 'Urutkan: SLA terdekat';
});
one('[data-saved-filter]')?.addEventListener('click', () => {
    if (!toast) return;
    one('strong', toast).textContent = 'Filter tersimpan dipakai';
    one('span', toast).textContent = 'Task risiko SLA dan prioritas tinggi.';
    toast.hidden = false;
});

all('.segmented').forEach((group) => all('button', group).forEach((button) => button.addEventListener('click', () => {
    all('button', group).forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
})));

all('[data-activity-filter]').forEach((filter, index) => filter.addEventListener('change', () => {
    if (index === 0) {
        all('.feed-item').forEach((item) => { item.hidden = !filter.checked; });
        return;
    }
    const item = all('.feed-item')[index - 1];
    if (item) item.hidden = !filter.checked;
}));

const mobileTaskFilter = one('[data-mobile-task-filter]');
mobileTaskFilter?.addEventListener('input', () => {
    const query = mobileTaskFilter.value.toLowerCase().trim();
    all('.mobile-stack .mobile-task').forEach((task) => { task.hidden = !task.textContent.toLowerCase().includes(query); });
});
const progressInput = one('[data-progress-input]');
progressInput?.addEventListener('input', () => { one('[data-progress-output]').textContent = `${progressInput.value}%`; });
const mobileToast = one('[data-mobile-toast]');
all('[data-mobile-simulate]').forEach((button) => button.addEventListener('click', () => {
    if (!mobileToast) return;
    one('span', mobileToast).textContent = button.dataset.mobileSimulate;
    mobileToast.hidden = false;
    window.setTimeout(() => { mobileToast.hidden = true; }, 2600);
}));
one('[data-sync-retry]')?.addEventListener('click', (event) => {
    event.currentTarget.disabled = true;
    event.currentTarget.textContent = 'Tersinkron';
    const detail = one('small', event.currentTarget.closest('.sync-queue-item'));
    if (detail) detail.textContent = 'Tersinkron sekarang · hash cocok';
});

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
