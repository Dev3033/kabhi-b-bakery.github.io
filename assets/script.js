/* ============================================================
   Kabhi B Bakery, Patan
   Mobile nav · live open status · menu render/filter · form
   ============================================================ */
(function () {
  "use strict";

  /* ---------------------------------------------------------
     1. Opening hours (minutes from midnight, Asia/Kolkata)
        Closing at 12:00 AM is stored as 1440.
     --------------------------------------------------------- */
  const HOURS = {
    Sun: { open: 510, close: 1440 }, // 8:30 AM
    Mon: { open: 510, close: 1440 },
    Tue: { open: 540, close: 1440 }, // 9:00 AM
    Wed: { open: 540, close: 1440 },
    Thu: { open: 540, close: 1440 },
    Fri: { open: 540, close: 1440 },
    Sat: { open: 540, close: 1440 },
  };

  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const DAY_LABEL = {
    Sun: "Sunday", Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday",
    Thu: "Thursday", Fri: "Friday", Sat: "Saturday",
  };

  function fmtTime(mins) {
    if (mins >= 1440) return "12:00 AM";
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    const h12 = h % 12 === 0 ? 12 : h % 12;
    const ap = h < 12 ? "AM" : "PM";
    return h12 + ":" + String(m).padStart(2, "0") + " " + ap;
  }

  /** Current day + minutes in Indian Standard Time, regardless of device timezone. */
  function istNow() {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(new Date());

    const get = (t) => parts.find((p) => p.type === t).value;
    let h = parseInt(get("hour"), 10);
    if (h === 24) h = 0;
    return { day: get("weekday"), minutes: h * 60 + parseInt(get("minute"), 10) };
  }

  function updateStatus() {
    const now = istNow();
    const today = HOURS[now.day];
    const isOpen = today && now.minutes >= today.open && now.minutes < today.close;

    const label = isOpen
      ? "Open now · closes " + fmtTime(today.close)
      : "Closed · opens " + fmtTime(today.open);

    document.querySelectorAll("[data-open-status]").forEach((el) => {
      el.textContent = label;
      el.classList.toggle("is-closed", !isOpen);
    });

    // Highlight today's row in every hours table
    document.querySelectorAll("[data-day]").forEach((row) => {
      row.classList.toggle("is-today", row.dataset.day === now.day);
    });
  }

  /* ---------------------------------------------------------
     2. Mobile navigation
     --------------------------------------------------------- */
  function initNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ---------------------------------------------------------
     3. Header shadow on scroll
     --------------------------------------------------------- */
  function initHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------------------------------------------------------
     4. Menu data + render + filter + search
     --------------------------------------------------------- */
  const CAT_LABEL = {
    cakes: "Cakes & Mini Cakes",
    pastries: "Pastries",
    breads: "Breads, Buns & Pav",
    savoury: "Savoury Snacks & Croissants",
    cafe: "Café Beverages",
  };

  const MENU = [
    /* ---- Cakes & Mini Cakes ---- */
    { cat: "cakes", name: "Choco Everyday Cake", note: "450 g", price: 432 },
    { cat: "cakes", name: "Black N White Cake", note: "450 g", price: 432 },
    { cat: "cakes", name: "Black Forest Cake", note: "450 g", price: 466 },
    { cat: "cakes", name: "Blueberry Cheese Cake", note: "350 g", price: 499 },
    { cat: "cakes", name: "Chocolate Caramel Cake", note: "450 g", price: 500 },
    { cat: "cakes", name: "Very Berry Cake", note: "450 g", price: 500 },
    { cat: "cakes", name: "Swiss Roll Cake", note: "450 g", price: 500 },
    { cat: "cakes", name: "Matilda Cake", note: "Celebration size", price: 943 },
    { cat: "cakes", name: "Mocha Magic Mini Cake", note: "190 g", price: 244 },
    { cat: "cakes", name: "Dark Choco Celebration Cake", note: "300 g", price: 333 },

    /* ---- Pastries ---- */
    { cat: "pastries", name: "Rich Pineapple Pastry", note: "Single piece", price: 140 },
    { cat: "pastries", name: "Chocolate Chips Pastry", note: "Single piece", price: 150 },
    { cat: "pastries", name: "Chocolate Excess Pastry", note: "Single piece", price: 155 },
    { cat: "pastries", name: "Swiss Truffle Pastry", note: "Single piece", price: 155 },
    { cat: "pastries", name: "Rajbhog Pastry", note: "Single piece", price: 165 },

    /* ---- Breads, Buns & Pav ---- */
    { cat: "breads", name: "Fruit Bread", note: "150 g", price: 25 },
    { cat: "breads", name: "Double Roti Wheat", note: "200 g", price: 25 },
    { cat: "breads", name: "Double Roti Wheat", note: "800 g", price: 75 },
    { cat: "breads", name: "White Bread", note: "300 g", price: 35 },
    { cat: "breads", name: "White Bread", note: "400 g", price: 45 },
    { cat: "breads", name: "White Bread (Sliced)", note: "800 g", price: 70 },
    { cat: "breads", name: "Bombay Vadapav", note: "6 pcs", price: 40 },
    { cat: "breads", name: "Crustless White Bread", note: "300 g", price: 45 },
    { cat: "breads", name: "Crustless White Bread", note: "600 g", price: 76 },
    { cat: "breads", name: "Double Roti", note: "400 g", price: 50 },
    { cat: "breads", name: "Vital Brown Bread", note: "400 g", price: 50 },
    { cat: "breads", name: "Wheat Crustless Bread", note: "300 g", price: 50 },
    { cat: "breads", name: "Wheat Crustless Bread", note: "600 g", price: 80 },
    { cat: "breads", name: "Multigrain Bread", note: "400 g", price: 55 },
    { cat: "breads", name: "Fiber Rich Slice", note: "1100 g", price: 95 },

    /* ---- Savoury Snacks & Croissants ---- */
    { cat: "savoury", name: "Veg Patties (Jain)", note: "Single piece", price: 68 },
    { cat: "savoury", name: "Paneer Sandwich", note: "1 pc", price: 75 },
    { cat: "savoury", name: "Paneer Chilly Patties", note: "Single piece", price: 82 },
    { cat: "savoury", name: "Cheesy Pizza Patties", note: "Single piece", price: 82 },
    { cat: "savoury", name: "Premium Butter Croissant", note: "Single piece", price: 120 },
    { cat: "savoury", name: "Cheese Croissant", note: "Single piece", price: 166 },
    { cat: "savoury", name: "Creamy Mushroom Open Toast", note: "Single piece", price: 183 },
    { cat: "savoury", name: "Snacks Biscuit Pizza", note: "Single piece", price: 223 },

    /* ---- Café Beverages ---- */
    { cat: "cafe", name: "Americano", note: "Select café outlets", price: 317 },
    { cat: "cafe", name: "Cappuccino", note: "Select café outlets", price: 396 },
    { cat: "cafe", name: "Caramel Latte", note: "Select café outlets", price: 475 },
    { cat: "cafe", name: "Hazelnut Latte", note: "Select café outlets", price: 475 },
  ];

  function initMenu() {
    const grid = document.getElementById("menu-grid");
    const tabs = document.getElementById("menu-tabs");
    const search = document.getElementById("menu-search");
    if (!grid) return;

    let activeCat = "all";
    let query = "";

    function render() {
      const list = MENU.filter((item) => {
        const catOk = activeCat === "all" || item.cat === activeCat;
        const q = query.trim().toLowerCase();
        const textOk =
          !q ||
          item.name.toLowerCase().includes(q) ||
          CAT_LABEL[item.cat].toLowerCase().includes(q);
        return catOk && textOk;
      });

      if (!list.length) {
        grid.innerHTML =
          '<div class="menu-empty"><strong>No items found.</strong><br>' +
          "Try a different keyword, or call us on " +
          '<a href="tel:+918488074884" style="color:var(--red);font-weight:700">084880 74884</a>.</div>';
        return;
      }

      grid.innerHTML = list
        .map(
          (item) =>
            '<article class="menu-card">' +
            '<span class="menu-tag">' + CAT_LABEL[item.cat] + "</span>" +
            "<h3>" + item.name + "</h3>" +
            '<p class="menu-note">' + item.note + "</p>" +
            '<span class="menu-price">₹' + item.price + "</span>" +
            "</article>"
        )
        .join("");
    }

    if (tabs) {
      tabs.addEventListener("click", (e) => {
        const btn = e.target.closest(".tab");
        if (!btn) return;
        activeCat = btn.dataset.cat;
        tabs.querySelectorAll(".tab").forEach((t) => {
          t.classList.toggle("is-active", t === btn);
          t.setAttribute("aria-pressed", String(t === btn));
        });
        render();
      });
    }

    if (search) {
      search.addEventListener("input", (e) => {
        query = e.target.value;
        render();
      });
    }

    render();
  }

  /* ---------------------------------------------------------
     5. Enquiry / order form
     --------------------------------------------------------- */
  function initForm() {
    const form = document.getElementById("enquiry-form");
    if (!form) return;
    const success = document.getElementById("form-success");
    const summary = document.getElementById("form-summary");

    const showError = (field, on) => field.closest(".field").classList.toggle("has-error", on);

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = form.elements.name;
      const phone = form.elements.phone;
      let valid = true;

      if (name.value.trim().length < 2) { showError(name, true); valid = false; }
      else showError(name, false);

      const digits = phone.value.replace(/\D/g, "");
      if (digits.length < 10) { showError(phone, true); valid = false; }
      else showError(phone, false);

      if (!valid) {
        form.querySelector(".has-error input")?.focus();
        return;
      }

      const item = form.elements.item.value.trim() || "General enquiry";
      const qty = form.elements.qty.value.trim();
      const date = form.elements.date.value;
      const message = form.elements.message.value.trim();

      const bits = [
        "Item: " + item,
        qty ? "Quantity: " + qty : "",
        date ? "Pickup date: " + date : "",
        message ? 'Message: "' + message + '"' : "",
      ].filter(Boolean);

      summary.innerHTML =
        "Thanks, <strong>" + name.value.trim() + "</strong>. Your enquiry is ready to send." +
        "<br><br>" + bits.join("<br>") +
        "<br><br>Tap below to call the shop and confirm your order — orders are confirmed " +
        "over the phone with advance online payment.";

      success.classList.add("is-visible");
      success.scrollIntoView({ behavior: "smooth", block: "center" });
      form.reset();

      /* ------------------------------------------------------
         OPTIONAL — to receive submissions by email instead,
         create a free form at https://formspree.io, then add
         action="https://formspree.io/f/YOUR_ID" method="POST"
         to the <form> tag in contact.html and delete this handler.
         ------------------------------------------------------ */
    });
  }

  /* ---------------------------------------------------------
     6. Scroll reveal
     --------------------------------------------------------- */
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => io.observe(el));
  }

  /* ---------------------------------------------------------
     7. Footer year
     --------------------------------------------------------- */
  function initYear() {
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ---------------------------------------------------------
     Boot
     --------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    initHeader();
    initMenu();
    initForm();
    initReveal();
    initYear();
    updateStatus();
    setInterval(updateStatus, 60 * 1000); // refresh every minute
  });
})();
