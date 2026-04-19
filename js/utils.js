// ============================================================
// js/utils.js
// Shared utilities untuk seluruh halaman Roomora
// ============================================================

// ─── TOAST NOTIFICATION ──────────────────────────────────────

function showToast(message, type = "success") {
  const existing = document.getElementById("roomora-toast");
  if (existing) existing.remove();

  const icons = { success: "✓", error: "✕", info: "ℹ", warning: "⚠" };
  const toast = document.createElement("div");
  toast.id = "roomora-toast";
  toast.className = `roomora-toast roomora-toast--${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span><span>${message}</span>`;
  document.body.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add("roomora-toast--show"));
  setTimeout(() => {
    toast.classList.remove("roomora-toast--show");
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// ─── LOADING STATE ───────────────────────────────────────────

function showLoading(containerId, text = "Memuat data...") {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = `
    <div class="roomora-loading">
      <div class="roomora-spinner"></div>
      <p>${text}</p>
    </div>`;
}

function showEmpty(containerId, message = "Tidak ada data.") {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = `
    <div class="roomora-empty">
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0H4m8-4v4m0 0l-2-2m2 2l2-2"/></svg>
      <p>${message}</p>
    </div>`;
}

// ─── STATUS BADGE ────────────────────────────────────────────

const STATUS_CONFIG = {
  // Booking status
  pending:   { label: "Pending",   cls: "badge-pending" },
  approved:  { label: "Approved",  cls: "badge-approved" },
  rejected:  { label: "Rejected",  cls: "badge-rejected" },
  completed: { label: "Completed", cls: "badge-completed" },
  cancelled: { label: "Cancelled", cls: "badge-cancelled" },
  // Room status
  available:   { label: "Tersedia",       cls: "badge-available" },
  maintenance: { label: "Maintenance",    cls: "badge-maintenance" },
  inactive:    { label: "Tidak Aktif",    cls: "badge-inactive" },
  // User status
  active:    { label: "Aktif",      cls: "badge-active" },
  suspended: { label: "Suspended",  cls: "badge-suspended" },
};

function statusBadge(status) {
  const cfg = STATUS_CONFIG[status] || { label: status, cls: "" };
  return `<span class="roomora-badge ${cfg.cls}">${cfg.label}</span>`;
}

// ─── DATE & TIME HELPERS ─────────────────────────────────────

function formatDate(dateStr) {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  return d.toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });
}

function formatTimestamp(ts) {
  if (!ts) return "-";
  return new Date(ts).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function todayStr() {
  return new Date().toISOString().split("T")[0];
}

// ─── URL PARAMS ──────────────────────────────────────────────

function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

// ─── MODAL ───────────────────────────────────────────────────

function confirmModal(message, onConfirm, confirmText = "Ya, Lanjutkan", type = "danger") {
  const existing = document.getElementById("roomora-modal");
  if (existing) existing.remove();

  const modal = document.createElement("div");
  modal.id = "roomora-modal";
  modal.className = "roomora-modal-overlay";
  modal.innerHTML = `
    <div class="roomora-modal">
      <p class="roomora-modal__msg">${message}</p>
      <div class="roomora-modal__actions">
        <button id="modal-cancel" class="btn-outline">Batal</button>
        <button id="modal-confirm" class="btn-${type}">${confirmText}</button>
      </div>
    </div>`;
  document.body.appendChild(modal);
  requestAnimationFrame(() => modal.classList.add("show"));

  document.getElementById("modal-cancel").onclick = () => {
    modal.classList.remove("show");
    setTimeout(() => modal.remove(), 300);
  };
  document.getElementById("modal-confirm").onclick = () => {
    modal.classList.remove("show");
    setTimeout(() => modal.remove(), 300);
    onConfirm();
  };
}

// ─── FORM VALIDATION ─────────────────────────────────────────

function setError(inputId, message) {
  const input = document.getElementById(inputId);
  if (!input) return;
  input.classList.add("input-error");
  const prev = input.parentElement.querySelector(".field-error");
  if (prev) prev.remove();
  const err = document.createElement("span");
  err.className = "field-error";
  err.textContent = message;
  input.parentElement.appendChild(err);
}

function clearErrors(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.querySelectorAll(".input-error").forEach(el => el.classList.remove("input-error"));
  form.querySelectorAll(".field-error").forEach(el => el.remove());
}
