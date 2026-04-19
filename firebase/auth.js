// ============================================================
// firebase/auth.js
// Firebase Authentication service
// ============================================================

const AuthService = (() => {

  // Register user baru
  async function register(fullName, email, password) {
    const userCredential = await auth.createUserWithEmailAndPassword(email, password);
    const user = userCredential.user;

    // Kirim email verifikasi
    await user.sendEmailVerification();

    // Simpan profil ke Realtime Database
    await db.ref(`users/${user.uid}`).set({
      fullName,
      email,
      phone: "",
      company: "",
      role: "user",
      status: "active",
      isEmailVerified: false,
      createdAt: Date.now(),
      updatedAt: Date.now()
    });

    return user;
  }

  // Login
  async function login(email, password) {
    const userCredential = await auth.signInWithEmailAndPassword(email, password);
    return userCredential.user;
  }

  // Logout
  async function logout() {
    await auth.signOut();
    window.location.href = "/login.html";
  }

  // Forgot password
  async function forgotPassword(email) {
    await auth.sendPasswordResetEmail(email);
  }

  // Ambil data user dari DB
  async function getUserProfile(uid) {
    const snap = await db.ref(`users/${uid}`).once("value");
    return snap.val();
  }

  // Update profile user
  async function updateProfile(uid, data) {
    await db.ref(`users/${uid}`).update({ ...data, updatedAt: Date.now() });
  }

  // Cek apakah user sudah login, redirect jika belum
  function requireAuth(callback) {
    auth.onAuthStateChanged(async (user) => {
      if (!user) {
        window.location.href = "/login.html";
        return;
      }
      const profile = await getUserProfile(user.uid);
      if (callback) callback(user, profile);
    });
  }

  // Redirect jika sudah login (untuk halaman login/register)
  function redirectIfLoggedIn() {
    auth.onAuthStateChanged(async (user) => {
      if (user) {
        const profile = await getUserProfile(user.uid);
        if (profile && profile.role === "admin") {
          window.location.href = "/admin-dashboard.html";
        } else {
          window.location.href = "/dashboard.html";
        }
      }
    });
  }

  // Require admin role
  function requireAdmin(callback) {
    auth.onAuthStateChanged(async (user) => {
      if (!user) {
        window.location.href = "/login.html";
        return;
      }
      const profile = await getUserProfile(user.uid);
      if (!profile || profile.role !== "admin") {
        window.location.href = "/dashboard.html";
        return;
      }
      if (callback) callback(user, profile);
    });
  }

  return { register, login, logout, forgotPassword, getUserProfile, updateProfile, requireAuth, redirectIfLoggedIn, requireAdmin };
})();
