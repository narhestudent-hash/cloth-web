/* Demo-only front-end authentication.
   Accounts are stored in this browser's localStorage and are NOT secure.
   Use a real backend for a public/production website. */
(() => {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  if (!loginForm || !signupForm) return;

  const title = document.getElementById("formTitle");
  const intro = document.getElementById("formIntro");
  const switchText = document.getElementById("switchText");
  const showSignup = document.getElementById("showSignup");
  const USERS_KEY = "wearglam_demo_users";
  const SESSION_KEY = "wearglam_current_user";

  // If a user is already signed in, send them straight to the products.
  if (localStorage.getItem(SESSION_KEY)) {
    window.location.replace("products.html");
    return;
  }

  function getUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; }
    catch { return []; }
  }

  function showMode(mode) {
    const signingUp = mode === "signup";
    loginForm.hidden = signingUp;
    signupForm.hidden = !signingUp;
    title.textContent = signingUp ? "Create your account." : "Welcome back.";
    intro.textContent = signingUp ? "Join WEARGLAM and find your next favourite look." : "Sign in to explore your style.";
    switchText.innerHTML = signingUp
      ? 'Already a member? <button type="button" id="showLogin">Log in</button>'
      : 'New to WEARGLAM? <button type="button" id="showSignup">Create an account</button>';
    const newSignupButton = document.getElementById("showSignup");
    const newLoginButton = document.getElementById("showLogin");
    if (newSignupButton) newSignupButton.addEventListener("click", () => showMode("signup"));
    if (newLoginButton) newLoginButton.addEventListener("click", () => showMode("login"));
  }

  showSignup.addEventListener("click", () => showMode("signup"));

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");
    const user = getUsers().find(item => item.email === email && item.password === password);

    if (!user) {
      message.classList.remove("success");
      message.textContent = "Email or password is incorrect. Please try again or create an account.";
      return;
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify({ name: user.name, email: user.email }));
    message.classList.add("success");
    message.textContent = "Login successful. Opening the collection…";
    window.location.href = "products.html";
  });

  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value;
    const message = document.getElementById("signupMessage");
    const users = getUsers();

    if (users.some(item => item.email === email)) {
      message.classList.remove("success");
      message.textContent = "An account with this email already exists. Please log in.";
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(SESSION_KEY, JSON.stringify({ name, email }));
    message.classList.add("success");
    message.textContent = "Your account is ready. Opening the collection…";
    window.location.href = "products.html";
  });
})();
