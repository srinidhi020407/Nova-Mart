// User Authentication & Session Module
let currentUser = JSON.parse(localStorage.getItem("novamart_user")) || null;
let isRegisterMode = false;

function handleAuthClick() {
  if (currentUser) {
    if (confirm(`Signed in as ${currentUser.name} (${currentUser.email}). Do you want to sign out?`)) {
      currentUser = null;
      localStorage.removeItem("novamart_user");
      updateAuthUI();
      updateOrderBadge();
      showToast("Signed out successfully.");
    }
  } else {
    openAuthModal();
  }
}

function openAuthModal() {
  closeAllModals();
  document.getElementById("overlay").classList.add("active");
  document.getElementById("authModal").classList.add("active");
}

function toggleAuthMode(e) {
  e.preventDefault();
  isRegisterMode = !isRegisterMode;
  document.getElementById("authTitle").textContent = isRegisterMode ? "Create Your Account ✨" : "Welcome Back 👋";
  document.getElementById("authSubtitle").textContent = isRegisterMode
    ? "Join NovaMart to unlock faster checkouts and order tracking."
    : "Sign in to save your cart and track your order history.";
  document.getElementById("nameGroup").style.display = isRegisterMode ? "block" : "none";
  document.getElementById("authSubmitBtn").textContent = isRegisterMode ? "Create Account" : "Sign In";
  document.getElementById("authSwitchText").textContent = isRegisterMode ? "Already have an account?" : "New to NovaMart?";
  document.getElementById("authSwitchLink").textContent = isRegisterMode ? "Sign In" : "Create an Account";
}

function submitAuth(e) {
  e.preventDefault();
  const email = document.getElementById("userEmailInput").value.trim();
  const nameInput = document.getElementById("userNameInput").value.trim();
  const displayName = isRegisterMode && nameInput ? nameInput : email.split("@")[0];

  currentUser = { name: displayName, email: email };
  localStorage.setItem("novamart_user", JSON.stringify(currentUser));

  updateAuthUI();
  updateOrderBadge();
  closeAllModals();
  showToast(`Welcome, ${currentUser.name}! 🎉`);
}

function updateAuthUI() {
  const btn = document.getElementById("authBtn");
  btn.textContent = currentUser ? `👤 Hi, ${currentUser.name}` : "👤 Sign In";
}
