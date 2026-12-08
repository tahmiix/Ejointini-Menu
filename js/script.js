/* ===== Ejointini Food Spot — site interactions (catalogue only, no cart) ===== */
document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Toast ---------- */
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  /* ---------- Shop category filters ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.filter;
      document.querySelectorAll(".product-card").forEach((card) => {
        card.classList.toggle("hidden", cat !== "all" && card.dataset.cat !== cat);
      });
    });
  });

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.querySelector(".nav-toggle");
  navToggle?.addEventListener("click", () => {
    document.querySelector(".main-nav")?.classList.toggle("open");
  });

  /* ---------- Age gate ---------- */
  const gate = document.getElementById("age-gate");
  if (gate) {
    if (sessionStorage.getItem("age-ok") === "yes") gate.remove();
    else {
      gate.classList.add("show");
      document.getElementById("age-yes")?.addEventListener("click", () => {
        sessionStorage.setItem("age-ok", "yes");
        gate.remove();
      });
      document.getElementById("age-no")?.addEventListener("click", () => {
        window.location.href = "https://www.google.com/search?q=grape+juice+recipes";
      });
    }
  }

  /* ---------- Contact form validation ---------- */
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const nameField  = form.querySelector("#cf-name");
      const emailField = form.querySelector("#cf-email");
      const msgField   = form.querySelector("#cf-message");

      const check = (input, ok) => {
        const group = input.closest(".form-group");
        group.classList.toggle("invalid", !ok);
        if (!ok) valid = false;
      };

      check(nameField,  nameField.value.trim().length >= 2);
      check(emailField, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value.trim()));
      check(msgField,   msgField.value.trim().length >= 10);

      if (valid) {
        form.reset();
        const ok = document.getElementById("form-success");
        ok.style.display = "block";
        showToast("Message sent — we'll be in touch!");
        setTimeout(() => (ok.style.display = "none"), 5000);
      }
    });
  }

  /* ---------- Newsletter (home) ---------- */
  document.getElementById("news-btn")?.addEventListener("click", (e) => {
    e.preventDefault();
    const input = document.getElementById("news-email");
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
      showToast("You're on the list! 📬");
      input.value = "";
    } else {
      showToast("Please enter a valid email");
      input.focus();
    }
  });

  /* ---------- Highlight active nav link ---------- */
  const page = document.body.dataset.page;
  document.querySelectorAll(".main-nav a").forEach((a) => {
    if (a.dataset.nav === page) a.classList.add("active");
  });
});
