(() => {
  const SESSION_KEY = "wearglam_current_user";
  const session = localStorage.getItem(SESSION_KEY);

  // Protect this page from visitors who have not signed in.
  if (!session) {
    window.location.replace("login.html");
    return;
  }

  let user = {};
  try { user = JSON.parse(session) || {}; } catch { user = {}; }
  const welcome = document.getElementById("welcomeUser");
  if (welcome && user.name) welcome.textContent = `HI, ${user.name.toUpperCase()}`;

  document.getElementById("logoutButton")?.addEventListener("click", () => {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = "login.html";
  });

  let cartCount = 0;
  const cartCountElement = document.getElementById("cartCount");
  const feedback = document.getElementById("cartFeedback");

  document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", () => {
      cartCount += 1;
      cartCountElement.textContent = cartCount;
      feedback.textContent = `${button.dataset.product} added to your demo cart.`;
    });
  });

  const filterButtons = document.querySelectorAll(".filter-button");
  const products = document.querySelectorAll(".shop-product");

  function applyFilter(filter) {
    let visible = 0;
    products.forEach(product => {
      const show = filter === "all" || product.dataset.category === filter;
      product.hidden = !show;
      if (show) visible += 1;
    });
    filterButtons.forEach(button => button.classList.toggle("active", button.dataset.filter === filter));
    document.getElementById("productCount").textContent = `${visible} ${visible === 1 ? "piece" : "pieces"}`;
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
  });
  document.querySelectorAll("[data-filter-link]").forEach(link => {
    link.addEventListener("click", () => applyFilter(link.dataset.filterLink));
  });
})();
  function handleBuy() {
    // Replace with your checkout URL or payment SDK trigger
    window.location.href = "/checkout";
  }
