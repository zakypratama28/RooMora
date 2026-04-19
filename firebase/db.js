// ============================================================
// firebase/db.js
// Firebase Realtime Database service — Rooms, Bookings, Users
// ============================================================

// ─── ROOMS ───────────────────────────────────────────────────

const RoomsService = (() => {

  async function getAll() {
    const snap = await db.ref("rooms").once("value");
    const data = snap.val() || {};
    return Object.entries(data).map(([id, val]) => ({ id, ...val }));
  }

  async function getById(id) {
    const snap = await db.ref(`rooms/${id}`).once("value");
    return snap.exists() ? { id, ...snap.val() } : null;
  }

  async function create(data) {
    const ref = db.ref("rooms").push();
    await ref.set({
      ...data,
      status: data.status || "available",
      createdAt: Date.now(),
      updatedAt: Date.now()
    });
    return ref.key;
  }

  async function update(id, data) {
    await db.ref(`rooms/${id}`).update({ ...data, updatedAt: Date.now() });
  }

  async function remove(id) {
    // Cek apakah ada booking aktif
    const bookings = await BookingsService.getByRoom(id);
    const active = bookings.filter(b => ["pending", "approved"].includes(b.status));
    if (active.length > 0) throw new Error("Room masih memiliki booking aktif dan tidak bisa dihapus.");
    await db.ref(`rooms/${id}`).remove();
  }

  return { getAll, getById, create, update, remove };
})();

// ─── BOOKINGS ────────────────────────────────────────────────

const BookingsService = (() => {

  async function getAll() {
    const snap = await db.ref("bookings").once("value");
    const data = snap.val() || {};
    return Object.entries(data).map(([id, val]) => ({ id, ...val }));
  }

  async function getById(id) {
    const snap = await db.ref(`bookings/${id}`).once("value");
    return snap.exists() ? { id, ...snap.val() } : null;
  }

  async function getByUser(userId) {
    const snap = await db.ref("bookings").orderByChild("userId").equalTo(userId).once("value");
    const data = snap.val() || {};
    return Object.entries(data).map(([id, val]) => ({ id, ...val }));
  }

  async function getByRoom(roomId) {
    const snap = await db.ref("bookings").orderByChild("roomId").equalTo(roomId).once("value");
    const data = snap.val() || {};
    return Object.entries(data).map(([id, val]) => ({ id, ...val }));
  }

  // Validasi bentrok jadwal
  async function hasConflict(roomId, bookingDate, startTime, endTime, excludeId = null) {
    const bookings = await getByRoom(roomId);
    return bookings.some(b => {
      if (excludeId && b.id === excludeId) return false;
      if (!["pending", "approved"].includes(b.status)) return false;
      if (b.bookingDate !== bookingDate) return false;
      return !(endTime <= b.startTime || startTime >= b.endTime);
    });
  }

  async function create(data) {
    const conflict = await hasConflict(data.roomId, data.bookingDate, data.startTime, data.endTime);
    if (conflict) throw new Error("Waktu booking bentrok dengan booking lain yang sudah ada.");
    const ref = db.ref("bookings").push();
    await ref.set({
      ...data,
      status: "pending",
      adminNote: "",
      approvedBy: "",
      approvedAt: null,
      createdAt: Date.now(),
      updatedAt: Date.now()
    });
    return ref.key;
  }

  async function updateStatus(id, status, adminNote = "", approvedBy = "") {
    const update = { status, adminNote, updatedAt: Date.now() };
    if (["approved", "rejected", "completed"].includes(status)) {
      update.approvedBy = approvedBy;
      update.approvedAt = Date.now();
    }
    await db.ref(`bookings/${id}`).update(update);
  }

  async function cancel(id, userId) {
    const booking = await getById(id);
    if (!booking) throw new Error("Booking tidak ditemukan.");
    if (booking.userId !== userId) throw new Error("Bukan booking milikmu.");
    if (!["pending", "approved"].includes(booking.status)) throw new Error("Booking tidak bisa dibatalkan.");
    await db.ref(`bookings/${id}`).update({ status: "cancelled", updatedAt: Date.now() });
  }

  async function remove(id) {
    await db.ref(`bookings/${id}`).remove();
  }

  return { getAll, getById, getByUser, getByRoom, hasConflict, create, updateStatus, cancel, remove };
})();

// ─── USERS ───────────────────────────────────────────────────

const UsersService = (() => {

  async function getAll() {
    const snap = await db.ref("users").once("value");
    const data = snap.val() || {};
    return Object.entries(data).map(([id, val]) => ({ id, ...val }));
  }

  async function getById(id) {
    const snap = await db.ref(`users/${id}`).once("value");
    return snap.exists() ? { id, ...snap.val() } : null;
  }

  async function update(id, data) {
    await db.ref(`users/${id}`).update({ ...data, updatedAt: Date.now() });
  }

  async function remove(id) {
    await db.ref(`users/${id}`).remove();
  }

  return { getAll, getById, update, remove };
})();
