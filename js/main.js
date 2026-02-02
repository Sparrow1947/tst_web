/* =========================================================
   Pet Store Web Application - main.js
   - Product data + filtering
   - localStorage cart (add/remove/update/total)
   - Active nav state + smooth scroll
   - Contact form Bootstrap validation
   ========================================================= */

(() => {
  "use strict";

  const STORAGE_KEY = "petStoreCartV1";

  const products = [
    {
      id: "dog_food_salmon",
      name: "Salmon & Rice Dog Food",
      price: 24.99,
      description: "Balanced kibble with omega-rich salmon for a shiny coat.",
      category: "Dogs",
      image: "https://source.unsplash.com/400x300/?dog-food,kibble",
      alt: "Bag of salmon dog food and kibble",
    },
    {
      id: "dog_treats_peanut",
      name: "Peanut Butter Training Treats",
      price: 9.49,
      description: "Soft, bite-size treats perfect for training sessions.",
      category: "Dogs",
      image: "https://source.unsplash.com/400x300/?dog-treats,biscuits",
      alt: "Dog treats in a bowl",
    },
    {
      id: "dog_toy_rope",
      name: "Durable Rope Tug Toy",
      price: 12.99,
      description: "Heavy-duty rope toy for tug, fetch, and healthy chewing.",
      category: "Dogs",
      image: "https://source.unsplash.com/400x300/?dog-toy,rope",
      alt: "Rope tug toy for dogs",
    },
    {
      id: "dog_collar_reflective",
      name: "Reflective Nylon Collar",
      price: 14.5,
      description: "Comfort-fit collar with reflective stitching for night walks.",
      category: "Dogs",
      image: "https://source.unsplash.com/400x300/?dog-collar,pet-collar",
      alt: "Reflective dog collar",
    },
    {
      id: "cat_litter_clumping",
      name: "Odor Control Clumping Litter",
      price: 18.99,
      description: "Fast-clumping litter for easier scooping and fresher rooms.",
      category: "Cats",
      image: "https://source.unsplash.com/400x300/?cat-litter,litter",
      alt: "Cat litter and scoop",
    },
    {
      id: "cat_scratcher_sisal",
      name: "Sisal Cat Scratcher Post",
      price: 29.99,
      description: "Sturdy scratcher that helps protect furniture from claws.",
      category: "Cats",
      image: "https://source.unsplash.com/400x300/?cat-scratcher,sisal",
      alt: "Cat scratching post",
    },
    {
      id: "cat_treats_tuna",
      name: "Tuna Bites Cat Treats",
      price: 7.99,
      description: "Crunchy tuna treats to reward good behavior.",
      category: "Cats",
      image: "https://source.unsplash.com/400x300/?cat-treats,tuna",
      alt: "Cat treats with tuna flavor",
    },
    {
      id: "bird_cage_compact",
      name: "Compact Bird Cage",
      price: 59.0,
      description: "Easy-clean cage with perches and feeding cups included.",
      category: "Birds",
      image: "https://source.unsplash.com/400x300/?bird-cage,aviary",
      alt: "Compact bird cage with perches",
    },
    {
      id: "bird_food_seedmix",
      name: "Premium Seed Mix",
      price: 11.25,
      description: "Nutrient-rich blend for finches, canaries, and parakeets.",
      category: "Birds",
      image: "https://source.unsplash.com/400x300/?bird-food,seeds",
      alt: "Bird seed mix",
    },
    {
      id: "fish_tank_glass",
      name: "Glass Aquarium Starter Tank",
      price: 89.99,
      description: "Crystal-clear glass tank for a calm, beautiful aquascape.",
      category: "Fish",
      image: "https://source.unsplash.com/400x300/?fish-tank,aquarium",
      alt: "Glass aquarium fish tank",
    },
    {
      id: "fish_food_flakes",
      name: "Tropical Fish Flakes",
      price: 6.5,
      description: "Daily flakes formulated for vibrant color and energy.",
      category: "Fish",
      image: "https://source.unsplash.com/400x300/?fish-food,flakes",
      alt: "Fish food flakes container",
    },
    {
      id: "smallpet_habitat",
      name: "Small Pet Habitat",
      price: 74.99,
      description: "Spacious habitat for hamsters and other small pets.",
      category: "Small Pets",
      image: "https://source.unsplash.com/400x300/?hamster-cage,small-pet",
      alt: "Small pet habitat cage",
    },
  ];

  // ---------- Utilities ----------
  const money = (n) =>
    new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(
      Number(n || 0)
    );

  const safeJsonParse = (value, fallback) => {
    try {
      return JSON.parse(value);
    } catch {
      return fallback;
    }
  };

  const getCart = () => {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = safeJsonParse(raw, { items: {} });
    if (!parsed || typeof parsed !== "object" || !parsed.items) return { items: {} };
    return parsed;
  };

  const setCart = (cart) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    updateCartBadge();
  };

  const getProductById = (id) => products.find((p) => p.id === id);

  const cartItemCount = (cart) =>
    Object.values(cart.items || {}).reduce((sum, qty) => sum + Number(qty || 0), 0);

  const cartSubtotal = (cart) =>
    Object.entries(cart.items || {}).reduce((sum, [id, qty]) => {
      const p = getProductById(id);
      if (!p) return sum;
      return sum + p.price * Number(qty || 0);
    }, 0);

  // ---------- Cart actions ----------
  const addToCart = (id, qty = 1) => {
    const p = getProductById(id);
    if (!p) return;

    const cart = getCart();
    const current = Number(cart.items[id] || 0);
    cart.items[id] = Math.min(99, current + Number(qty || 1));
    setCart(cart);

    toast(`Added to cart: ${p.name}`);
  };

  const removeFromCart = (id) => {
    const cart = getCart();
    delete cart.items[id];
    setCart(cart);
  };

  const updateCartQty = (id, qty) => {
    const cart = getCart();
    const n = Number(qty);
    if (!Number.isFinite(n)) return;
    if (n <= 0) {
      delete cart.items[id];
    } else {
      cart.items[id] = Math.min(99, Math.max(1, Math.round(n)));
    }
    setCart(cart);
  };

  const clearCart = () => setCart({ items: {} });

  // ---------- UI helpers ----------
  const updateCartBadge = () => {
    const badge = document.querySelector("[data-cart-count]");
    if (!badge) return;
    const cart = getCart();
    const count = cartItemCount(cart);
    badge.textContent = String(count);
    badge.classList.toggle("d-none", count === 0);
  };

  const setActiveNav = () => {
    const path = (location.pathname || "").split("/").pop() || "index.html";
    document.querySelectorAll("[data-nav]").forEach((a) => {
      const href = (a.getAttribute("href") || "").split("/").pop();
      const isActive = href === path;
      a.classList.toggle("active", isActive);
      if (isActive) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  };

  const initFadeIns = () => {
    const els = Array.from(document.querySelectorAll(".fade-in"));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("show");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
  };

  const toast = (message) => {
    const el = document.getElementById("toast");
    if (!el || !window.bootstrap) return;
    el.querySelector(".toast-body").textContent = message;
    const t = window.bootstrap.Toast.getOrCreateInstance(el, { delay: 2200 });
    t.show();
  };

  // ---------- Products rendering + filtering ----------
  const renderProducts = (container, list) => {
    if (!container) return;
    container.innerHTML = list
      .map((p) => {
        const safeName = escapeHtml(p.name);
        const safeDesc = escapeHtml(p.description);
        return `
          <div class="col">
            <div class="card h-100">
              <img class="card-img-top product-img" src="${p.image}" alt="${escapeHtml(
          p.alt
        )}" loading="lazy" width="400" height="300">
              <div class="card-body d-flex flex-column">
                <div class="d-flex justify-content-between align-items-start gap-2">
                  <h3 class="h6 mb-1">${safeName}</h3>
                  <span class="badge badge-ps">${escapeHtml(p.category)}</span>
                </div>
                <p class="small-note mb-3">${safeDesc}</p>
                <div class="mt-auto d-flex align-items-center justify-content-between">
                  <div class="price">${money(p.price)}</div>
                  <button class="btn btn-sm btn-primary" type="button"
                    data-add-to-cart="${escapeHtml(p.id)}" aria-label="Add ${safeName} to cart">
                    <i class="bi bi-bag-plus me-1" aria-hidden="true"></i>Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    container.querySelectorAll("[data-add-to-cart]").forEach((btn) => {
      btn.addEventListener("click", () => addToCart(btn.getAttribute("data-add-to-cart")));
    });
  };

  const initProductPages = () => {
    const grid = document.getElementById("productGrid");
    if (!grid) return;

    const search = document.getElementById("productSearch");
    const sort = document.getElementById("productSort");
    const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));

    let activeCategory = "All";

    const apply = () => {
      const q = (search?.value || "").trim().toLowerCase();
      const sortVal = sort?.value || "featured";
      const filtered = products
        .filter((p) => (activeCategory === "All" ? true : p.category === activeCategory))
        .filter((p) => {
          if (!q) return true;
          return (
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
          );
        })
        .slice();

      if (sortVal === "price-asc") filtered.sort((a, b) => a.price - b.price);
      if (sortVal === "price-desc") filtered.sort((a, b) => b.price - a.price);
      if (sortVal === "name-asc") filtered.sort((a, b) => a.name.localeCompare(b.name));
      if (sortVal === "name-desc") filtered.sort((a, b) => b.name.localeCompare(a.name));

      renderProducts(grid, filtered);
      const countEl = document.getElementById("productCount");
      if (countEl) countEl.textContent = `${filtered.length} item(s)`;
    };

    filterButtons.forEach((b) => {
      b.addEventListener("click", () => {
        activeCategory = b.getAttribute("data-filter") || "All";
        filterButtons.forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        apply();
      });
    });

    search?.addEventListener("input", apply);
    sort?.addEventListener("change", apply);

    // initial state
    const defaultBtn = filterButtons.find((b) => b.getAttribute("data-filter") === "All");
    if (defaultBtn) defaultBtn.classList.add("active");
    apply();

    // If arriving via hash (e.g., products.html#Dogs), auto-select that category.
    const applyHashFilter = () => {
      const raw = (location.hash || "").replace(/^#/, "");
      if (!raw) return;
      const hash = decodeURIComponent(raw);
      const button = filterButtons.find((b) => b.getAttribute("data-filter") === hash);
      if (button) button.click();
    };

    applyHashFilter();
    window.addEventListener("hashchange", applyHashFilter);
  };

  const initFeaturedSection = () => {
    const container = document.getElementById("featuredGrid");
    if (!container) return;
    const featured = products.slice(0, 6);
    renderProducts(container, featured);
  };

  // ---------- Cart page rendering ----------
  const initCartPage = () => {
    const tableBody = document.getElementById("cartTableBody");
    if (!tableBody) return;

    const emptyState = document.getElementById("cartEmpty");
    const summarySubtotal = document.getElementById("cartSubtotal");
    const summaryTotal = document.getElementById("cartTotal");
    const clearBtn = document.getElementById("cartClear");

    const render = () => {
      const cart = getCart();
      const entries = Object.entries(cart.items || {});
      const isEmpty = entries.length === 0;

      emptyState?.classList.toggle("d-none", !isEmpty);
      document.getElementById("cartContent")?.classList.toggle("d-none", isEmpty);

      if (isEmpty) {
        tableBody.innerHTML = "";
        if (summarySubtotal) summarySubtotal.textContent = money(0);
        if (summaryTotal) summaryTotal.textContent = money(0);
        return;
      }

      tableBody.innerHTML = entries
        .map(([id, qty]) => {
          const p = getProductById(id);
          if (!p) return "";
          const line = p.price * Number(qty || 0);
          return `
            <tr>
              <td class="align-middle">
                <div class="d-flex align-items-center gap-3">
                  <img src="${p.image}" alt="${escapeHtml(
            p.alt
          )}" width="64" height="48" class="rounded object-fit-cover" loading="lazy">
                  <div>
                    <div class="fw-semibold">${escapeHtml(p.name)}</div>
                    <div class="small-note">${escapeHtml(p.category)}</div>
                  </div>
                </div>
              </td>
              <td class="align-middle">${money(p.price)}</td>
              <td class="align-middle" style="max-width: 120px;">
                <input class="form-control form-control-sm" type="number" min="1" max="99"
                  value="${escapeHtml(String(qty))}" aria-label="Quantity for ${escapeHtml(
            p.name
          )}" data-cart-qty="${escapeHtml(id)}">
              </td>
              <td class="align-middle fw-semibold">${money(line)}</td>
              <td class="align-middle text-end">
                <button class="btn btn-sm btn-outline-danger" type="button"
                  data-cart-remove="${escapeHtml(id)}" aria-label="Remove ${escapeHtml(
            p.name
          )} from cart">
                  <i class="bi bi-trash3" aria-hidden="true"></i>
                </button>
              </td>
            </tr>
          `;
        })
        .join("");

      tableBody.querySelectorAll("[data-cart-remove]").forEach((btn) => {
        btn.addEventListener("click", () => {
          removeFromCart(btn.getAttribute("data-cart-remove"));
          render();
        });
      });

      tableBody.querySelectorAll("[data-cart-qty]").forEach((input) => {
        input.addEventListener("change", () => {
          updateCartQty(input.getAttribute("data-cart-qty"), input.value);
          render();
        });
      });

      const subtotal = cartSubtotal(cart);
      if (summarySubtotal) summarySubtotal.textContent = money(subtotal);
      if (summaryTotal) summaryTotal.textContent = money(subtotal);
    };

    clearBtn?.addEventListener("click", () => {
      clearCart();
      render();
      toast("Cart cleared");
    });

    render();
  };

  // ---------- Contact validation ----------
  const initBootstrapValidation = () => {
    const forms = Array.from(document.querySelectorAll(".needs-validation"));
    if (!forms.length) return;
    forms.forEach((form) => {
      form.addEventListener(
        "submit",
        (event) => {
          if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
          } else {
            // demo submission: prevent actual navigation
            event.preventDefault();
            toast("Thanks! We'll reply within 1–2 business days.");
            form.reset();
            form.classList.remove("was-validated");
            return;
          }
          form.classList.add("was-validated");
        },
        false
      );
    });
  };

  // ---------- Security: HTML escaping for template strings ----------
  const escapeHtml = (str) =>
    String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  // ---------- Global init ----------
  document.addEventListener("DOMContentLoaded", () => {
    setActiveNav();
    updateCartBadge();
    initFadeIns();
    initBootstrapValidation();
    initProductPages();
    initFeaturedSection();
    initCartPage();

    // Smooth scroll for same-page anchors (improves older browsers)
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const href = a.getAttribute("href");
        const target = href ? document.querySelector(href) : null;
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Hook generic add-to-cart buttons across pages
    document.querySelectorAll("[data-add-to-cart]").forEach((btn) => {
      btn.addEventListener("click", () => addToCart(btn.getAttribute("data-add-to-cart")));
    });
  });
})();

