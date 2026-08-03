const one = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollToView = (element, block = 'start') => element?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block });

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
document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (drawer && !drawer.hidden) return setDrawer(false);
    if (modal && !modal.hidden) return setModal(false);
    const openDialog = one('[data-assignment-dialog]:not([hidden]),[data-approval-dialog]:not([hidden]),[data-admin-dialog]:not([hidden])');
    if (!openDialog) return;
    openDialog.hidden = true;
    document.body.style.overflow = '';
    previousFocus?.focus();
});

const toast = one('[data-component="toast"]');
all('[data-demo-action]').forEach((button) => button.addEventListener('click', () => {
    if (modal && !modal.hidden) setModal(false);
    if (!toast) return;
    toast.hidden = false;
    window.setTimeout(() => { toast.hidden = true; }, 2400);
}));

all('[role="tablist"]').forEach((tablist) => {
    const tabs = all('[role="tab"]', tablist);
    tabs.forEach((tab, index) => {
        tab.tabIndex = tab.getAttribute('aria-selected') === 'true' || !tabs.some((item) => item.getAttribute('aria-selected') === 'true') && index === 0 ? 0 : -1;
        tab.addEventListener('click', () => tabs.forEach((item) => {
            item.setAttribute('aria-selected', String(item === tab));
            item.tabIndex = item === tab ? 0 : -1;
        }));
        tab.addEventListener('keydown', (event) => {
            const current = tabs.indexOf(tab);
            const next = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? (current + 1) % tabs.length
                : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? (current - 1 + tabs.length) % tabs.length
                    : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : -1;
            if (next < 0) return;
            event.preventDefault();
            tabs[next].focus();
            tabs[next].click();
        });
    });
});
all('.tabs[role="group"]').forEach((group) => all('button', group).forEach((button) => button.addEventListener('click', () => {
    all('button', group).forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
})));

const entryTabs = all('[data-entry-tab]');
entryTabs.forEach((tab) => tab.addEventListener('click', () => {
    const type = tab.dataset.entryTab;
    entryTabs.forEach((item) => item.setAttribute('aria-pressed', String(item === tab)));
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
    const visibleRows = all('.task-table tbody tr').filter((row) => !row.hidden).length;
    if (one('[data-task-result-count]')) one('[data-task-result-count]').textContent = `${visibleRows} task ditampilkan`;
});
const taskSelections = all('[data-task-select]');
const syncTaskSelection = () => {
    const selected = taskSelections.filter((input) => input.checked).length;
    const bar = one('[data-bulk-bar]');
    const selectAll = one('[data-bulk-select-all]');
    if (bar) bar.hidden = selected === 0;
    if (one('[data-bulk-count]')) one('[data-bulk-count]').textContent = `${selected} dipilih`;
    if (selectAll) {
        selectAll.checked = selected === taskSelections.length && selected > 0;
        selectAll.indeterminate = selected > 0 && selected < taskSelections.length;
    }
    all('[data-bulk-bar] button').forEach((button) => { button.disabled = selected === 0; });
};
taskSelections.forEach((input) => input.addEventListener('change', syncTaskSelection));
one('[data-bulk-select-all]')?.addEventListener('change', (event) => {
    taskSelections.forEach((input) => { input.checked = event.currentTarget.checked; });
    syncTaskSelection();
});
one('[data-sort-tasks]')?.addEventListener('click', (event) => {
    const body = one('.task-table tbody');
    if (body) [...body.children].reverse().forEach((row) => body.append(row));
    event.currentTarget.textContent = event.currentTarget.textContent.includes('terdekat') ? 'Urutkan: batas SLA terjauh' : 'Urutkan: batas SLA terdekat';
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
const approvalStatus = one('[data-approval-status]');
const approvalPriority = one('[data-approval-priority]');
const approvalSla = one('[data-approval-sla]');
const approvalUnit = one('[data-approval-unit]');
const approvalRequester = one('[data-approval-requester]');
const approvalStage = one('[data-approval-stage]');
let approvalKpi = 'all';
const filterApprovals = () => {
    const query = approvalSearch?.value.toLowerCase().trim() || '';
    let visible = 0;
    approvalRows.forEach((row) => {
        const kpiMatch = approvalKpi === 'all' || row.dataset.status === approvalKpi;
        const show = kpiMatch && (!query || row.textContent.toLowerCase().includes(query))
            && (!approvalStatus || approvalStatus.value === 'all' || row.dataset.status === approvalStatus.value)
            && (!approvalPriority || approvalPriority.value === 'all' || row.dataset.priority === approvalPriority.value)
            && (!approvalSla || approvalSla.value === 'all' || row.dataset.sla === approvalSla.value)
            && (!approvalUnit || approvalUnit.value === 'all' || row.dataset.unit === approvalUnit.value)
            && (!approvalRequester || approvalRequester.value === 'all' || row.dataset.requester === approvalRequester.value)
            && (!approvalStage || approvalStage.value === 'all' || row.dataset.stage === approvalStage.value);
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
[approvalSearch, approvalStatus, approvalPriority, approvalSla, approvalUnit, approvalRequester, approvalStage].filter(Boolean).forEach((control) => control.addEventListener(control.tagName === 'INPUT' ? 'input' : 'change', filterApprovals));
one('[data-approval-reset]')?.addEventListener('click', () => {
    approvalSearch.value = '';
    [approvalStatus, approvalPriority, approvalSla, approvalUnit, approvalRequester, approvalStage].filter(Boolean).forEach((control) => { control.value = 'all'; });
    approvalKpi = 'all';
    all('[data-approval-filter]').forEach((item, index) => { item.classList.toggle('active', index === 0); item.setAttribute('aria-pressed', String(index === 0)); });
    filterApprovals();
});
one('[data-approval-sort]')?.addEventListener('change', (event) => {
    const body = one('.approval-table tbody');
    const rows = [...approvalRows].sort((a, b) => event.currentTarget.value === 'age' ? Number(b.dataset.age) - Number(a.dataset.age) : event.currentTarget.value === 'priority' ? ({ tinggi: 0, sedang: 1 }[a.dataset.priority] - { tinggi: 0, sedang: 1 }[b.dataset.priority]) : ({ overdue: 0, risk: 1, safe: 2 }[a.dataset.sla] - { overdue: 0, risk: 1, safe: 2 }[b.dataset.sla]));
    rows.forEach((row) => body.append(row));
});

const approvalDecision = all('[data-approval-decision]');
const approvalReason = one('[data-approval-reason]');
const approvalConfirm = one('[data-approval-confirm]');
const decisionImpact = one('[data-decision-impact] p');
const reasonRequirement = one('[data-reason-requirement]');
const selectedApprovalDecision = () => one('[data-approval-decision]:checked');
const validateApprovalDecision = () => {
    const choice = selectedApprovalDecision()?.value;
    const reasonRequired = ['revision', 'evidence', 'reject'].includes(choice);
    if (reasonRequirement) reasonRequirement.textContent = reasonRequired ? 'Wajib untuk keputusan ini' : 'Opsional untuk persetujuan';
    if (approvalReason) approvalReason.required = reasonRequired;
    if (approvalConfirm) approvalConfirm.disabled = !choice || reasonRequired && !approvalReason.value.trim();
};
approvalDecision.forEach((input) => input.addEventListener('change', () => {
    const impacts = {
        approve: 'Task diteruskan ke Dimas Aditya untuk persetujuan tahap 2.',
        revision: 'Task dikembalikan ke Raka dengan catatan revisi wajib.',
        evidence: 'Pelaksana diminta menambah bukti tanpa mengulang seluruh pekerjaan.',
        reject: 'Proses approval dihentikan. Task tetap tersimpan dalam audit.',
    };
    if (decisionImpact) decisionImpact.textContent = impacts[input.value];
    validateApprovalDecision();
}));
approvalReason?.addEventListener('input', validateApprovalDecision);
approvalConfirm?.addEventListener('click', () => {
    const dialog = one('[data-approval-dialog]');
    const choice = selectedApprovalDecision();
    one('[data-dialog-summary]').textContent = `${choice.closest('label').querySelector('b').textContent}. ${decisionImpact.textContent}`;
    previousFocus = approvalConfirm;
    dialog.hidden = false;
    one('[data-cancel-decision]', dialog).focus();
});
one('[data-cancel-decision]')?.addEventListener('click', () => { one('[data-approval-dialog]').hidden = true; approvalConfirm.focus(); });
one('[data-submit-decision]')?.addEventListener('click', () => {
    one('[data-approval-dialog]').hidden = true;
    approvalConfirm.disabled = true;
    approvalConfirm.textContent = 'Keputusan tercatat';
    one('[data-approval-feedback]').textContent = 'Simulasi berhasil. Audit keputusan dan timestamp tercatat.';
});
one('[data-delegate-approval]')?.addEventListener('click', (event) => {
    event.currentTarget.hidden = true;
    one('[data-delegate-form]').hidden = false;
});
one('[data-confirm-delegation]')?.addEventListener('click', () => {
    const state = one('[data-delegation-state]');
    one('p', state).textContent = 'Review didelegasikan ke Nadia Putri. Sari tetap tercatat sebagai approver asal.';
    one('[data-delegate-form]', state).hidden = true;
});
all('[data-evidence-preview]').forEach((button) => button.addEventListener('click', () => { button.textContent = 'Preview dibuka'; }));

const mobileApprovalCards = all('[data-mobile-approval-card]');
all('[data-mobile-approval-filter]').forEach((button) => button.addEventListener('click', () => {
    all('[data-mobile-approval-filter]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    let visible = 0;
    mobileApprovalCards.forEach((card) => { card.hidden = card.dataset.status !== button.dataset.mobileApprovalFilter; if (!card.hidden) visible += 1; });
    one('[data-mobile-approval-empty]').hidden = visible > 0;
}));
one('[data-mobile-approval-search]')?.addEventListener('input', (event) => {
    const query = event.currentTarget.value.toLowerCase().trim();
    mobileApprovalCards.forEach((card) => { card.hidden = !card.textContent.toLowerCase().includes(query); });
});
const mobileDecision = all('[data-mobile-approval-decision]');
const mobileReason = one('[data-mobile-approval-reason]');
const mobileConfirm = one('[data-mobile-approval-confirm]');
const validateMobileDecision = () => {
    const choice = one('[data-mobile-approval-decision]:checked')?.value;
    const required = ['revision', 'evidence', 'reject'].includes(choice);
    if (one('[data-mobile-reason-label]')) one('[data-mobile-reason-label]').textContent = required ? 'Wajib untuk keputusan ini' : 'Opsional untuk persetujuan';
    if (mobileConfirm) mobileConfirm.disabled = !choice || required && !mobileReason.value.trim();
};
mobileDecision.forEach((input) => input.addEventListener('change', () => {
    const impact = { approve: 'Diteruskan ke tahap 2.', revision: 'Dikembalikan untuk revisi.', evidence: 'Bukti tambahan diminta.', reject: 'Proses approval dihentikan.' }[input.value];
    one('[data-mobile-decision-impact] p').textContent = impact;
    validateMobileDecision();
}));
mobileReason?.addEventListener('input', validateMobileDecision);
mobileConfirm?.addEventListener('click', () => {
    mobileConfirm.disabled = true;
    mobileConfirm.textContent = 'Keputusan tercatat';
    one('[data-mobile-approval-feedback]').textContent = 'Simulasi berhasil. Keputusan masuk audit approval.';
});

const notificationRows = all('[data-notification-row]');
let notificationQuickFilter = 'all';
const filterNotifications = () => {
    const query = one('[data-notification-search]')?.value.toLowerCase().trim() || '';
    const type = one('[data-notification-type]')?.value || 'all';
    const period = one('[data-notification-period]')?.value || 'all';
    let visible = 0;
    notificationRows.forEach((row) => {
        const quick = notificationQuickFilter === 'all' || notificationQuickFilter === 'unread' && row.dataset.read === 'unread' || notificationQuickFilter === 'critical' && row.classList.contains('critical') || notificationQuickFilter === 'action' && row.dataset.action === 'action';
        const show = quick && (!query || row.textContent.toLowerCase().includes(query)) && (type === 'all' || row.dataset.type === type) && (period === 'all' || row.dataset.period === period);
        row.hidden = !show;
        if (show) visible += 1;
    });
    if (one('[data-notification-result]')) one('[data-notification-result]').textContent = `${visible} notifikasi`;
    if (one('[data-notification-empty]')) one('[data-notification-empty]').hidden = visible > 0 || !one('[data-notification-error]').hidden;
};
all('[data-notification-filter]').forEach((button) => button.addEventListener('click', () => {
    notificationQuickFilter = button.dataset.notificationFilter;
    all('[data-notification-filter]').forEach((item) => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
    filterNotifications();
}));
[one('[data-notification-search]'), one('[data-notification-type]'), one('[data-notification-period]')].filter(Boolean).forEach((control) => control.addEventListener(control.tagName === 'INPUT' ? 'input' : 'change', filterNotifications));
const resetNotificationFilters = () => {
    notificationQuickFilter = 'all';
    if (one('[data-notification-search]')) one('[data-notification-search]').value = '';
    [one('[data-notification-type]'), one('[data-notification-period]')].filter(Boolean).forEach((control) => { control.value = 'all'; });
    all('[data-notification-filter]').forEach((item, index) => { item.classList.toggle('active', index === 0); item.setAttribute('aria-pressed', String(index === 0)); });
    one('[data-notification-error]')?.setAttribute('hidden', '');
    one('.notification-list')?.removeAttribute('hidden');
    filterNotifications();
};
all('[data-notification-reset], [data-notification-reset-empty]').forEach((button) => button.addEventListener('click', resetNotificationFilters));
const syncUnreadCount = () => {
    const count = notificationRows.filter((row) => row.dataset.read === 'unread').length;
    all('[data-unread-count], [data-topbar-unread]').forEach((node) => { node.textContent = count; node.hidden = count === 0; });
};
all('[data-notification-read]').forEach((button) => button.addEventListener('click', () => {
    const row = button.closest('[data-notification-row]');
    const unread = row.dataset.read === 'unread';
    row.dataset.read = unread ? 'read' : 'unread';
    row.classList.toggle('unread', !unread);
    button.setAttribute('aria-label', unread ? 'Tandai belum dibaca' : 'Tandai dibaca');
    syncUnreadCount();
    filterNotifications();
}));
all('[data-mark-all-read], [data-dropdown-mark-read]').forEach((button) => button.addEventListener('click', () => {
    notificationRows.forEach((row) => { row.dataset.read = 'read'; row.classList.remove('unread'); });
    syncUnreadCount();
    if (one('[data-notification-dropdown]')) one('[data-notification-dropdown]').hidden = true;
}));
one('[data-notification-error-demo]')?.addEventListener('click', () => { one('.notification-list').hidden = true; one('[data-notification-empty]').hidden = true; one('[data-notification-error]').hidden = false; });
one('[data-notification-retry]')?.addEventListener('click', resetNotificationFilters);
all('[data-notification-preference]').forEach((input) => input.addEventListener('change', () => { one('[data-preference-feedback]').textContent = 'Preferensi diperbarui untuk prototype.'; }));
const notificationPreferences = one('[data-notification-preferences]');
const preferencesBackdrop = one('[data-preferences-backdrop]');
const notificationSettings = one('[data-notification-settings]');
const setPreferencesOpen = (open) => {
    if (!notificationPreferences) return;
    notificationPreferences.hidden = !open;
    preferencesBackdrop.hidden = !open;
    notificationSettings?.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('preferences-open', open);
    if (open) one('[data-close-preferences]', notificationPreferences)?.focus();
};
notificationSettings?.addEventListener('click', () => setPreferencesOpen(true));
one('[data-close-preferences]')?.addEventListener('click', () => { setPreferencesOpen(false); notificationSettings?.focus(); });
preferencesBackdrop?.addEventListener('click', () => setPreferencesOpen(false));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && notificationPreferences && !notificationPreferences.hidden) { setPreferencesOpen(false); notificationSettings?.focus(); } });
const notificationTrigger = one('[data-notification-trigger]');
notificationTrigger?.addEventListener('click', () => {
    const dropdown = one('[data-notification-dropdown]');
    dropdown.hidden = !dropdown.hidden;
    notificationTrigger.setAttribute('aria-expanded', String(!dropdown.hidden));
});
document.addEventListener('click', (event) => {
    const dropdown = one('[data-notification-dropdown]');
    if (dropdown && !dropdown.hidden && !dropdown.contains(event.target) && !notificationTrigger.contains(event.target)) { dropdown.hidden = true; notificationTrigger.setAttribute('aria-expanded', 'false'); }
});
const notificationToast = one('[data-notification-toast]');
if (notificationToast && location.pathname === '/notifications') setTimeout(() => { notificationToast.hidden = false; }, 700);
one('[data-close-notification-toast]')?.addEventListener('click', () => { notificationToast.hidden = true; });

const mobileNotificationRows = all('[data-mobile-notification-row]');
const syncMobileUnread = () => { if (one('[data-mobile-unread-count]')) one('[data-mobile-unread-count]').textContent = mobileNotificationRows.filter((row) => row.classList.contains('unread')).length; };
all('[data-mobile-notification-filter]').forEach((button) => button.addEventListener('click', () => {
    all('[data-mobile-notification-filter]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    let visible = 0;
    mobileNotificationRows.forEach((row) => { row.hidden = button.dataset.mobileNotificationFilter !== 'all' && row.dataset.type !== button.dataset.mobileNotificationFilter; if (!row.hidden) visible += 1; });
    one('[data-mobile-notification-empty]').hidden = visible > 0;
}));
all('[data-mobile-notification-read]').forEach((button) => button.addEventListener('click', () => { button.closest('[data-mobile-notification-row]').classList.toggle('unread'); syncMobileUnread(); }));
all('[data-mobile-mark-read]').forEach((button) => button.addEventListener('click', () => { mobileNotificationRows.forEach((row) => row.classList.remove('unread')); syncMobileUnread(); }));

const adminDialog = one('[data-admin-dialog]');
const adminSave = one('[data-admin-save]'), adminDiscard = one('[data-admin-discard]'), adminSaveStatus = one('[data-admin-save-status]');
const setAdminDirty = (dirty) => {
    if (!adminSave) return;
    adminSave.disabled = !dirty;
    adminDiscard.disabled = !dirty;
    adminSaveStatus.textContent = dirty ? 'Perubahan belum disimpan' : 'Tidak ada perubahan';
    one('[data-admin-savebar]')?.classList.toggle('dirty', dirty);
};
all('.admin-panel input, .admin-panel select, .admin-panel textarea').forEach((control) => control.addEventListener('change', () => setAdminDirty(true)));
adminSave?.addEventListener('click', () => { setAdminDirty(false); adminSaveStatus.textContent = 'Simulasi tersimpan · baru saja'; });
adminDiscard?.addEventListener('click', () => { setAdminDirty(false); });
all('[data-open-admin-dialog], [data-admin-action]').forEach((button) => button.addEventListener('click', () => {
    if (button.closest('[data-admin-dialog]') || !adminDialog) return;
    previousFocus = button;
    adminDialog.hidden = false;
    one('input', adminDialog)?.focus();
}));
one('[data-close-admin-dialog]')?.addEventListener('click', () => { adminDialog.hidden = true; previousFocus?.focus(); });
one('[data-save-admin-dialog]')?.addEventListener('click', () => {
    adminDialog.hidden = true;
    previousFocus?.focus();
    const toast = one('[data-component="toast"]');
    if (toast) { toast.hidden = false; one('strong', toast).textContent = 'Simulasi tersimpan'; one('span', toast).textContent = 'Tidak ada data persisten yang diubah.'; setTimeout(() => { toast.hidden = true; }, 2400); }
});
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && adminDialog && !adminDialog.hidden) adminDialog.hidden = true; });
one('[data-admin-search]')?.addEventListener('input', (event) => {
    const query = event.currentTarget.value.toLowerCase().trim();
    all('[data-admin-row], [data-tree-node]').forEach((row) => { row.hidden = !row.textContent.toLowerCase().includes(query); });
});
all('[data-tree-node]').forEach((node) => node.addEventListener('click', () => {
    all('[data-tree-node]').forEach((item) => item.removeAttribute('aria-current'));
    node.setAttribute('aria-current', 'true');
    const name = node.dataset.nodeName;
    if (one('[data-selected-org-title]')) one('[data-selected-org-title]').textContent = name;
    if (one('[data-selected-org-name]')) one('[data-selected-org-name]').textContent = name;
    const icon = one('.tree-node-icon', node)?.textContent;
    if (one('.organization-identity-icon')) one('.organization-identity-icon').textContent = icon;
}));
one('[data-admin-reset]')?.addEventListener('click', () => {
    if (one('[data-admin-search]')) one('[data-admin-search]').value = '';
    all('[data-admin-row], [data-tree-node]').forEach((row) => { row.hidden = false; });
});
one('[data-admin-state-demo]')?.addEventListener('click', () => {
    const state = one('[data-admin-empty]');
    state.hidden = !state.hidden;
    if (!state.hidden) { state.innerHTML = '<span class="material-symbols-rounded">inbox</span><h2>Kosong</h2><p>Belum ada konfigurasi untuk filter ini.</p>'; scrollToView(state); }
});
all('[data-template-tab]').forEach((button) => button.addEventListener('click', () => {
    all('[data-template-tab]').forEach((item) => item.removeAttribute('aria-current'));
    button.setAttribute('aria-current', 'true');
}));
one('[data-template-preview]')?.addEventListener('click', (event) => { event.currentTarget.textContent = 'Preview task dibuka'; });
all('[data-preview-device]').forEach((button) => button.addEventListener('click', () => {
    all('[data-preview-device]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    one('[data-watermark-preview]')?.classList.toggle('mobile-preview', button.dataset.previewDevice === 'mobile');
}));
const updatePriorityRecommendation = () => {
    const impact = Number(one('[data-impact]')?.value || 1), urgency = Number(one('[data-urgency]')?.value || 1), score = impact * urgency;
    const level = score >= 8 ? 'Kritis' : score >= 5 ? 'Tinggi' : score >= 3 ? 'Sedang' : 'Rendah';
    if (one('[data-priority-result] b')) one('[data-priority-result] b').textContent = `${level} · skor ${score}`;
};
[one('[data-impact]'), one('[data-urgency]')].filter(Boolean).forEach((select) => select.addEventListener('change', updatePriorityRecommendation));

const createWizard = one('[data-create-wizard]');
if (createWizard) {
    let step = 1;
    const count = Number(createWizard.dataset.stepCount), steps = all('[data-create-step]', createWizard), navs = all('[data-create-nav]', createWizard);
    const value = (selector) => one(selector, createWizard)?.value || '';
    const syncCreatePreview = () => {
        const map = [['[data-preview-title]','[data-create-title]'],['[data-preview-category]','[data-create-category]'],['[data-preview-unit]','[data-create-unit]'],['[data-preview-owner]','[data-create-owner]'],['[data-preview-sla]','[data-create-sla]']];
        map.forEach(([target,source]) => all(target,createWizard).forEach((node)=>{node.textContent=value(source);}));
        const priority=value('[data-create-priority]'), approval=value('[data-create-approval]');
        all('[data-preview-priority]',createWizard).forEach(n=>n.textContent=priority.split(' · ')[0]); all('[data-preview-approval]',createWizard).forEach(n=>n.textContent=approval.replace('Approval ',''));
        [['[data-review-title]','[data-create-title]'],['[data-review-category]','[data-create-category]'],['[data-review-owner]','[data-create-owner]'],['[data-review-priority]','[data-create-priority]'],['[data-review-sla]','[data-create-sla]'],['[data-review-approval]','[data-create-approval]']].forEach(([target,source])=>{const n=one(target,createWizard);if(n)n.textContent=value(source);});
    };
    const validStep = () => all('input[required],textarea[required],select[required]', steps[step-1]).every((field)=>field.value.trim() && (field.type !== 'checkbox' || field.checked));
    const renderCreate = () => {
        steps.forEach((panel,i)=>panel.hidden=i+1!==step);
        navs.forEach((nav,i)=>{const n=i+1;if(n===step)nav.setAttribute('aria-current','step');else nav.removeAttribute('aria-current');nav.disabled=n>step;nav.classList.toggle('done',n<step);one('small',nav).textContent=n===step?'Saat ini':n<step?'Selesai':['Sumber dan hasil','Owner dan peserta','Unit dan lokasi','Prioritas dan jadwal','Bukti dan akses','Periksa dan buat'][i];});
        one('[data-create-prev]').disabled=step===1; const next=one('[data-create-next]'); next.disabled=!validStep();
        next.innerHTML=step===count?'Buat task<span class="material-symbols-rounded">task_alt</span>':'Berikutnya<span class="material-symbols-rounded">arrow_forward</span>';
        one('[data-create-action-title]').textContent=one('h2',steps[step-1]).textContent; one('[data-create-feedback]').textContent=validStep()?(step===count?'Siap membuat task simulasi.':'Langkah lengkap · lanjutkan.'):'Lengkapi field wajib untuk melanjutkan.';
        one('[data-create-draft-status]').textContent=`Draft · langkah ${step}/${count}`; one('[data-preview-step]').textContent=`${step}/${count}`; one('[data-preview-progress]').style.width=`${step/count*100}%`; syncCreatePreview();
    };
    all('input,textarea,select',createWizard).forEach(field=>field.addEventListener('input',renderCreate));
    navs.forEach(nav=>nav.addEventListener('click',()=>{if(!nav.disabled){step=Number(nav.dataset.createNav);renderCreate();}}));
    one('[data-create-prev]').addEventListener('click',()=>{step=Math.max(1,step-1);renderCreate();});
    one('[data-create-next]').addEventListener('click',()=>{if(!validStep()){renderCreate();return;}if(step<count){step+=1;renderCreate();scrollToView(one('.create-wizard-layout'));return;}one('[data-create-success]').hidden=false;scrollToView(one('[data-create-success]'),'center');});
    one('[data-create-jump-review]').addEventListener('click',()=>{step=count;renderCreate();});
    renderCreate();
}

const flowWizard = one('[data-flow-wizard]');
if (flowWizard) {
    let current = 1;
    const count = Number(flowWizard.dataset.flowCount);
    const steps = all('[data-flow-wizard-step]', flowWizard);
    const navs = all('[data-flow-wizard-nav]', flowWizard);
    const renderFlowStep = () => {
        steps.forEach((step) => { step.hidden = Number(step.dataset.flowWizardStep) !== current; });
        navs.forEach((nav, index) => {
            const number = index + 1, done = one('[data-flow-step-confirm]', steps[index])?.checked;
            if (number === current) nav.setAttribute('aria-current', 'step'); else nav.removeAttribute('aria-current');
            nav.disabled = number > current && !one('[data-flow-step-confirm]', steps[number - 2])?.checked;
            one('small', nav).textContent = done ? 'Selesai' : number === current ? 'Saat ini' : number < current ? 'Perlu ditinjau' : 'Belum dibuka';
            one('i', nav).textContent = done ? 'check_circle' : number === current ? 'radio_button_checked' : 'radio_button_unchecked';
            nav.classList.toggle('done', Boolean(done));
        });
        const confirm = one('[data-flow-step-confirm]', steps[current - 1]);
        one('[data-flow-prev]').disabled = current === 1;
        one('[data-flow-next]').disabled = !confirm.checked;
        one('[data-flow-next]').innerHTML = current === count ? 'Selesaikan alur<span class="material-symbols-rounded">verified</span>' : 'Berikutnya<span class="material-symbols-rounded">arrow_forward</span>';
        one('[data-flow-progress-current]').textContent = current;
        one('[data-flow-progress-label]').textContent = navs.filter((_, i) => one('[data-flow-step-confirm]', steps[i])?.checked).length ? 'Sedang berjalan' : 'Belum dimulai';
        one('[data-flow-action-title]').textContent = one('h2', steps[current - 1]).textContent;
        one('[data-flow-action-copy]').textContent = confirm.checked ? (current === count ? 'Siap menyelesaikan alur' : 'Checkpoint selesai · lanjutkan') : 'Selesaikan checkpoint untuk melanjutkan';
    };
    navs.forEach((nav) => nav.addEventListener('click', () => { if (!nav.disabled) { current = Number(nav.dataset.flowWizardNav); renderFlowStep(); } }));
    steps.forEach((step) => one('[data-flow-step-confirm]', step).addEventListener('change', renderFlowStep));
    one('[data-flow-prev]').addEventListener('click', () => { current = Math.max(1, current - 1); renderFlowStep(); });
    one('[data-flow-next]').addEventListener('click', () => {
        if (current < count) { current += 1; renderFlowStep(); scrollToView(one('.flow-wizard-stage')); return; }
        one('[data-flow-result]').hidden = false;
        one('[data-flow-progress-label]').textContent = 'Selesai';
        scrollToView(one('[data-flow-result]'), 'center');
    });
    renderFlowStep();
}

const accountToast = (copy = 'Aksi tidak dipersistenkan.') => {
    const toast = one('[data-account-toast]'); if (!toast) return;
    one('span:last-child', toast).textContent = copy; toast.hidden = false;
    clearTimeout(window.accountToastTimer); window.accountToastTimer = setTimeout(() => { toast.hidden = true; }, 2500);
};
all('[data-account-preference] input:not(:disabled)').forEach((input) => input.addEventListener('change', () => {
    one('[data-account-feedback]').textContent = 'Preferensi diperbarui untuk sesi demo.';
    accountToast('Preferensi notifikasi diperbarui (simulasi).');
}));
all('[data-revoke-session]').forEach((button) => button.addEventListener('click', () => {
    const session = button.closest('article'); button.disabled = true; button.textContent = 'Dicabut'; session.classList.add('revoked');
    accountToast('Sesi perangkat dicabut (simulasi).');
}));
all('[data-account-action], [data-system-contact]').forEach((button) => button.addEventListener('click', () => accountToast()));
one('[data-qa-close]')?.addEventListener('click', () => one('.qa-state-switcher')?.remove());

const showReportToast = (copy) => {
    const toast = one('[data-report-toast]');
    if (!toast) return;
    one('[data-report-toast-copy]').textContent = copy;
    toast.hidden = false;
    clearTimeout(window.reportToastTimer);
    window.reportToastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
};
const reportCards = all('[data-report-card]');
const filterReportCatalog = () => {
    const query = one('[data-report-search]')?.value.toLowerCase().trim() || '';
    const category = one('[data-report-category][aria-pressed="true"]')?.dataset.reportCategory || 'all';
    let visible = 0;
    reportCards.forEach((card) => { card.hidden = !card.textContent.toLowerCase().includes(query) || category !== 'all' && card.dataset.category !== category; if (!card.hidden) visible += 1; });
    if (one('[data-report-empty]')) one('[data-report-empty]').hidden = visible > 0;
};
one('[data-report-search]')?.addEventListener('input', filterReportCatalog);
all('[data-report-category]').forEach((button) => button.addEventListener('click', () => {
    all('[data-report-category]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    filterReportCatalog();
}));
all('[data-report-export]').forEach((button) => button.addEventListener('click', () => showReportToast(`Export ${button.dataset.reportExport} siap diunduh (simulasi).`)));
all('[data-schedule-report]').forEach((button) => button.addEventListener('click', () => showReportToast('Jadwal internal report ditambahkan (simulasi).')));
all('[data-saved-filter]').forEach((button) => button.addEventListener('click', () => showReportToast('Saved filter dibuka (simulasi).')));
one('[data-report-table-search]')?.addEventListener('input', (event) => {
    const query = event.currentTarget.value.toLowerCase().trim();
    all('[data-report-row]').forEach((row) => { row.hidden = !row.textContent.toLowerCase().includes(query); });
});
all('[data-report-demo-state]').forEach((button) => button.addEventListener('click', () => {
    const panel = one('[data-report-state-panel]'), state = button.dataset.reportDemoState;
    panel.hidden = false;
    panel.setAttribute('role', state === 'error' ? 'alert' : 'status');
    panel.tabIndex = -1;
    panel.innerHTML = `<span class="material-symbols-rounded">${state === 'loading' ? 'hourglass_top' : state === 'error' ? 'cloud_off' : state === 'no-access' ? 'lock' : 'inbox'}</span><h2>${state === 'no-access' ? 'No-access' : state[0].toUpperCase()+state.slice(1)}</h2><p>State laporan prototype untuk QA.</p>`;
    scrollToView(panel, 'center');
    panel.focus();
}));
const auditRows = all('[data-audit-row]');
one('[data-audit-search]')?.addEventListener('input', (event) => {
    const query = event.currentTarget.value.toLowerCase().trim(); let visible = 0;
    auditRows.forEach((row) => { row.hidden = !row.textContent.toLowerCase().includes(query); if (!row.hidden) visible += 1; });
    one('[data-audit-empty]').hidden = visible > 0;
});
auditRows.forEach((row) => row.addEventListener('click', () => {
    auditRows.forEach((item) => item.removeAttribute('aria-current')); row.setAttribute('aria-current','true');
    const e = JSON.parse(row.dataset.event), detail = one('[data-audit-detail]');
    one('header .eyebrow',detail).textContent = `Detail audit · ${e[0]}`;
    one('header h2',detail).textContent = e[2];
    const dd = all('.audit-metadata dd',detail); [ `${e[7]} · Timestamp`, `${e[3]} · Actor`, `${e[4]} · ${e[5]}`, 'Area Barat / Unit Distribusi', e[8], e[6] ].forEach((x,i)=>{if(dd[i])dd[i].textContent=x;});
    one('.audit-diff .before b',detail).textContent=e[10]; one('.audit-diff .after b',detail).textContent=e[11]; one('.audit-reason blockquote',detail).textContent=e[9];
}));
one('[data-audit-reset]')?.addEventListener('click', () => { if(one('[data-audit-search]')) one('[data-audit-search]').value=''; auditRows.forEach(r=>r.hidden=false); one('[data-audit-empty]').hidden=true; });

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

const focusable = (root) => all('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', root)
    .filter((element) => !element.hidden && element.getClientRects().length);
all('.material-symbols-rounded').forEach((icon) => icon.setAttribute('aria-hidden', 'true'));
all('.breadcrumbs').forEach((breadcrumb) => {
    if (!breadcrumb.hasAttribute('aria-label')) breadcrumb.setAttribute('aria-label', 'Breadcrumb');
    all('span', breadcrumb).filter((span) => span.textContent.trim() === '/').forEach((separator) => separator.setAttribute('aria-hidden', 'true'));
});
all('table').forEach((table) => {
    if (!one('caption', table)) {
        const caption = document.createElement('caption');
        caption.className = 'sr-only';
        caption.textContent = table.closest('section,div')?.querySelector('h2,h3')?.textContent || 'Tabel data';
        table.prepend(caption);
    }
    all('thead th', table).forEach((header) => header.setAttribute('scope', 'col'));
});
all('input[placeholder]:not([aria-label])').forEach((input) => input.setAttribute('aria-label', input.placeholder));
const openOverlays = () => [modal, drawer, assignmentDialog, one('[data-approval-dialog]'), adminDialog, notificationPreferences]
    .filter((overlay) => overlay && !overlay.closest('[hidden]'));
const closeOverlay = (overlay) => {
    if (overlay === modal) setModal(false);
    else if (overlay === drawer) setDrawer(false);
    else {
        overlay.hidden = true;
        if (overlay === notificationPreferences) {
            preferencesBackdrop.hidden = true;
            document.body.classList.remove('preferences-open');
            notificationSettings?.setAttribute('aria-expanded', 'false');
        }
        document.body.style.overflow = '';
        previousFocus?.focus();
    }
};
document.addEventListener('keydown', (event) => {
    const activeOverlay = openOverlays().at(-1);
    if (event.key === 'Escape' && activeOverlay) {
        event.preventDefault();
        closeOverlay(activeOverlay);
        return;
    }
    if (event.key !== 'Tab' || !activeOverlay) return;
    const items = focusable(activeOverlay);
    if (!items.length) return;
    const first = items[0];
    const last = items.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});
