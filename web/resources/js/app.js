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

const approvalRows = all('[data-approval-row]');
const approvalSearch = one('[data-approval-search]');
const approvalPriority = one('[data-approval-priority]');
const approvalSla = one('[data-approval-sla]');
let approvalKpi = 'all';
const filterApprovals = () => {
    const query = approvalSearch?.value.toLowerCase().trim() || '';
    let visible = 0;
    approvalRows.forEach((row) => {
        const kpiMatch = approvalKpi === 'all' || approvalKpi === 'risk' && row.dataset.sla === 'risk' || approvalKpi === 'overdue' && row.dataset.sla === 'overdue' || approvalKpi === 'revision' && false;
        const show = kpiMatch && (!query || row.textContent.toLowerCase().includes(query)) && (!approvalPriority || approvalPriority.value === 'all' || row.dataset.priority === approvalPriority.value) && (!approvalSla || approvalSla.value === 'all' || row.dataset.sla === approvalSla.value);
        row.hidden = !show;
        if (show) visible += 1;
    });
    const label = `${visible} item`;
    if (one('[data-approval-count]')) one('[data-approval-count]').textContent = label;
    if (one('[data-approval-footer-count]')) one('[data-approval-footer-count]').textContent = visible;
    if (one('[data-approval-empty]')) one('[data-approval-empty]').hidden = visible > 0;
};
all('[data-approval-filter]').forEach((button) => button.addEventListener('click', () => {
    approvalKpi = button.dataset.approvalFilter;
    all('[data-approval-filter]').forEach((item) => {
        item.classList.toggle('active', item === button);
        item.setAttribute('aria-pressed', String(item === button));
    });
    filterApprovals();
}));
[approvalSearch, approvalPriority, approvalSla].filter(Boolean).forEach((control) => control.addEventListener(control.tagName === 'INPUT' ? 'input' : 'change', filterApprovals));
one('[data-approval-reset]')?.addEventListener('click', () => {
    approvalSearch.value = '';
    approvalPriority.value = 'all';
    approvalSla.value = 'all';
    approvalKpi = 'all';
    all('[data-approval-filter]').forEach((item, index) => { item.classList.toggle('active', index === 0); item.setAttribute('aria-pressed', String(index === 0)); });
    filterApprovals();
});
one('[data-approval-sort]')?.addEventListener('change', (event) => {
    const body = one('.approval-table tbody');
    const rows = [...approvalRows].sort((a, b) => event.currentTarget.value === 'age' ? Number(b.dataset.age) - Number(a.dataset.age) : event.currentTarget.value === 'priority' ? ({ tinggi: 0, sedang: 1 }[a.dataset.priority] - { tinggi: 0, sedang: 1 }[b.dataset.priority]) : ({ risk: 0, safe: 1 }[a.dataset.sla] - { risk: 0, safe: 1 }[b.dataset.sla]));
    rows.forEach((row) => body.append(row));
});

all('[data-dashboard-filter]').forEach((control) => control.addEventListener('change', () => {
    const header = one('.dashboard-page-header .eyebrow');
    if (header) header.textContent = `Koordinator · ${all('[data-dashboard-filter]')[0].value}`;
}));
one('[data-dashboard-reset]')?.addEventListener('click', () => {
    all('[data-dashboard-filter]').forEach((control) => { control.selectedIndex = 0; });
});
one('[data-map-list-toggle]')?.addEventListener('click', (event) => {
    const map = one('.regional-overview .region-map');
    const list = one('[data-region-list]');
    map.hidden = !map.hidden;
    list.hidden = !list.hidden;
    event.currentTarget.textContent = map.hidden ? 'Ubah ke peta' : 'Ubah ke daftar';
});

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
all('[data-sync-retry]').forEach((button) => button.addEventListener('click', (event) => {
    event.currentTarget.disabled = true;
    event.currentTarget.textContent = 'Tersinkron';
    const details = all('small', event.currentTarget.closest('.sync-queue-item'));
    if (details.length) details.at(-1).textContent = 'Berhasil · tersinkron sekarang';
}));
one('[data-sync-all]')?.addEventListener('click', (event) => {
    all('[data-sync-retry]').forEach((button) => button.click());
    event.currentTarget.textContent = 'Semua tersinkron';
    event.currentTarget.disabled = true;
});
all('[data-conflict-choice]').forEach((button) => button.addEventListener('click', () => {
    all('[data-conflict-choice]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    const note = one('.conflict-card>p');
    if (note) note.textContent = `${button.textContent} dipilih. Konfirmasi akhir diperlukan; versi lain tetap di audit.`;
}));
all('[data-upload-action]').forEach((button) => button.addEventListener('click', () => {
    button.textContent = { pause: 'Resume', retry: 'Mengunggah', cancel: 'Dibatalkan' }[button.dataset.uploadAction];
}));
one('[data-local-draft]')?.addEventListener('click', (event) => {
    event.currentTarget.textContent = 'Draft tersimpan di perangkat';
});

const updateWizard = one('[data-update-wizard]');
if (updateWizard) {
    let step = 1;
    const steps = all('[data-wizard-step]', updateWizard);
    const indicators = all('[data-wizard-indicator]', updateWizard);
    const next = one('[data-wizard-next]', updateWizard);
    const back = one('[data-wizard-back]', updateWizard);
    const submit = one('[data-wizard-submit]', updateWizard);
    const feedback = one('[data-wizard-feedback]', updateWizard);
    const selectedTask = () => one('input[name="wizard-task"]:checked', updateWizard);
    const selectedType = () => one('input[name="wizard-type"]:checked', updateWizard);
    const activeFields = () => one(`[data-wizard-fields="${selectedType()?.value}"]`, updateWizard);
    const valid = () => {
        if (step === 1) return !!selectedTask();
        if (step === 2) return !!selectedType();
        if (step !== 3) return true;
        const fields = activeFields();
        if (!fields) return false;
        const required = all('[data-wizard-required]', fields);
        const complete = required.every((field) => field.value.trim());
        const attachment = selectedType()?.value !== 'Bukti' || all('[data-wizard-attachment]', fields).some((input) => input.files.length);
        return complete && attachment;
    };
    const render = () => {
        steps.forEach((item) => { item.hidden = Number(item.dataset.wizardStep) !== step; });
        indicators.forEach((item) => {
            const number = Number(item.dataset.wizardIndicator);
            item.classList.toggle('active', number === step);
            item.classList.toggle('done', number < step);
        });
        const type = selectedType()?.value;
        all('[data-wizard-fields]', updateWizard).forEach((fields) => { fields.hidden = fields.dataset.wizardFields !== type; });
        if (type) one('[data-wizard-form-title]', updateWizard).textContent = `Isi update ${type.toLowerCase()}`;
        back.hidden = step === 1;
        next.hidden = step === 4;
        submit.hidden = step !== 4;
        next.disabled = !valid();
        if (step === 4) {
            one('[data-wizard-review-task]', updateWizard).textContent = `${selectedTask().value} · ${selectedTask().dataset.taskTitle}`;
            one('[data-wizard-review-type]', updateWizard).textContent = type;
            const summaries = {
                Progres: `${one('[data-wizard-progress]', updateWizard).value}% · ${one('[data-wizard-required]', activeFields()).value}`,
                Status: `${one('select', activeFields()).value} · ${one('textarea', activeFields()).value}`,
                Catatan: one('textarea', activeFields()).value,
                Bukti: `${one('[data-wizard-file-name]', updateWizard).textContent} · ${one('textarea', activeFields()).value}`,
            };
            one('[data-wizard-review-summary]', updateWizard).textContent = summaries[type];
        }
    };
    all('input[name="wizard-task"],input[name="wizard-type"]', updateWizard).forEach((input) => input.addEventListener('change', render));
    all('[data-wizard-required]', updateWizard).forEach((field) => field.addEventListener('input', render));
    all('[data-wizard-attachment]', updateWizard).forEach((input) => input.addEventListener('change', () => {
        const files = all('[data-wizard-attachment]', updateWizard).flatMap((item) => [...item.files]);
        one('[data-wizard-file-name]', updateWizard).textContent = files.length ? files.map((file) => file.name).join(', ') : 'Belum ada lampiran dipilih.';
        render();
    }));
    one('[data-wizard-progress]', updateWizard)?.addEventListener('input', (event) => {
        one('[data-wizard-progress-output]', updateWizard).textContent = `${event.currentTarget.value}%`;
    });
    one('[data-wizard-task-search]', updateWizard)?.addEventListener('input', (event) => {
        const query = event.currentTarget.value.toLowerCase().trim();
        all('.wizard-task', updateWizard).forEach((task) => { task.hidden = !task.textContent.toLowerCase().includes(query); });
    });
    next.addEventListener('click', () => { if (valid() && step < 4) { step += 1; render(); } });
    back.addEventListener('click', () => { if (step > 1) { step -= 1; render(); } });
    submit.addEventListener('click', () => {
        submit.disabled = true;
        submit.textContent = 'Update tersimpan';
        feedback.textContent = 'Simulasi berhasil. Update masuk antrean sinkronisasi.';
    });
    const params = new URLSearchParams(window.location.search);
    const presetTask = params.get('task');
    const presetType = params.get('type');
    const taskInput = presetTask ? one(`input[name="wizard-task"][value="${CSS.escape(presetTask)}"]`, updateWizard) : null;
    const typeInput = presetType ? one(`input[name="wizard-type"][value="${CSS.escape(presetType)}"]`, updateWizard) : null;
    if (taskInput) taskInput.checked = true;
    if (typeInput) typeInput.checked = true;
    if (taskInput && typeInput) step = 3;
    else if (taskInput) step = 2;
    render();
}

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
