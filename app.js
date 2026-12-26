(() => {
  const data = window.HUA_BANQUET_DATA;
  const state = {
    day: "weekday", // 'weekday' | 'weekend'
    category: "all",
    query: "",
    people: 2,
    teaRate: 12,
    teaLabel: "早市",
    cart: {} // { itemId: qty }
  };

  // Build flat item map for quick lookup
  const itemMap = new Map();
  data.categories.forEach((cat) => {
    cat.items.forEach((item) => {
      itemMap.set(item.id, { ...item, categoryName: cat.name });
    });
  });

  // Elements
  const tierStrip = document.getElementById("tierStrip");
  const categoryTabs = document.getElementById("categoryTabs");
  const menuContainer = document.getElementById("menuContainer");
  const menuCount = document.getElementById("menuCount");
  const menuSearch = document.getElementById("menuSearch");
  const shareTextPreview = document.getElementById("shareTextPreview");

  const fabCart = document.getElementById("fabCart");
  const fabBadge = document.getElementById("fabBadge");
  const cartDrawer = document.getElementById("cartDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerItems = document.getElementById("drawerItems");
  const drawerDayLabel = document.getElementById("drawerDayLabel");
  const peopleCountEl = document.getElementById("peopleCount");
  const teaSessionEl = document.getElementById("teaSession");

  const calcFoodEl = document.getElementById("calcFood");
  const calcTeaDescEl = document.getElementById("calcTeaDesc");
  const calcTeaEl = document.getElementById("calcTea");
  const calcServiceEl = document.getElementById("calcService");
  const calcTotalEl = document.getElementById("calcTotal");
  const calcPerPersonEl = document.getElementById("calcPerPerson");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  function formatMoney(n) {
    const fixed = Number.isInteger(n) ? `${n}` : n.toFixed(1);
    return `$${fixed}`;
  }

  function getItemPrice(item) {
    if (typeof item.weekdayPrice === "number" && typeof item.weekendPrice === "number") {
      return state.day === "weekday" ? item.weekdayPrice : item.weekendPrice;
    }
    if (item.tier) {
      return data.tierPrices[state.day][item.tier];
    }
    return item.price || 0;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildShareSummary(includeCart = false) {
    const r = data.restaurant;
    const lines = [
      `推薦一間新茶樓俾大家：${r.name} 🥟🍵`,
      `📍 地址：${r.addressZh}`,
      `🚇 交通：${r.mtr}`,
      `🕒 營業時間：每日 08:00 開始`,
      `   ・早／午市點心及甜品：08:00–15:30`,
      `   ・小菜／燒味／粥／煲仔飯／粉麵飯：11:00–15:30`,
      `   （※ 晚市時段建議出發前確認）`,
      `🔥 開幕優惠（08:00–15:30）：黑松露鮑魚豆苗餃（3隻）平日 $23.8／假日 $29.8`,
      `✨ 11:00 後全日開幕優惠：黃金石斛花燉象拔蚌湯 $198、蒸東星斑 $298、精品五福拼盤 $168、南非12頭乾鮑 $298`,
      `🥢 精選套餐：魚翅鮑魚老虎蝦餐 $568/位（兩位起）、燉湯海味盆東星斑餐 $1,488（供四位用）`,
      `💰 假日早市（10:50 前落單）：超值孖寶 $46.8 自選 2 款`,
      `🍵 茶芥：早市/下午茶 $12/位、午市 $15/位（另加一服務費）`
    ];

    const cartEntries = Object.entries(state.cart).filter(([, qty]) => qty > 0);
    if (includeCart && cartEntries.length > 0) {
      const dayText = state.day === "weekday" ? "平日" : "假日";
      lines.push("", `📝 我哋心水想叫（按${dayText}價・${state.people}位參考）：`);
      let food = 0;
      cartEntries.forEach(([id, qty]) => {
        const item = itemMap.get(id);
        if (!item) return;
        const unitPrice = getItemPrice(item);
        food += unitPrice * qty;
        lines.push(`・${item.name} × ${qty}（${formatMoney(unitPrice * qty)}）`);
      });
      const tea = state.teaRate * state.people;
      const service = (food + tea) * 0.1;
      const total = food + tea + service;
      lines.push(
        `預計總數：${formatMoney(total)}（包茶芥 ${formatMoney(tea)} 及加一），人均約 ${formatMoney(total / state.people)}`
      );
    }

    lines.push("", `🗺️ Google Maps：${r.mapsUrl}`);
    return lines.join("\n");
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(successMsg);
      } catch {
        showToast("複製失敗，請手動選取文字");
      }
      ta.remove();
    }
  }

  function renderTierStrip() {
    const prices = data.tierPrices[state.day];
    const tiers = ["S", "M", "L", "XL", "EX"];
    tierStrip.innerHTML = tiers
      .map(
        (key) => `
      <span class="tier-item">
        <span class="t-name">${data.tierLabels[key]}</span>
        <span class="t-price">${formatMoney(prices[key])}</span>
      </span>`
      )
      .join("");
  }

  function renderCategoryTabs() {
    const allBtn = `<button type="button" class="cat-tab ${state.category === "all" ? "is-active" : ""}" data-cat="all" role="tab" aria-selected="${state.category === "all"}">全部</button>`;
    const rest = data.categories
      .map(
        (cat) =>
          `<button type="button" class="cat-tab ${state.category === cat.id ? "is-active" : ""}" data-cat="${cat.id}" role="tab" aria-selected="${state.category === cat.id}">${escapeHtml(cat.name)}</button>`
      )
      .join("");
    categoryTabs.innerHTML = allBtn + rest;
  }

  function renderMenu() {
    const q = state.query.trim().toLowerCase();
    let totalShown = 0;

    const groupsHtml = data.categories
      .filter((cat) => state.category === "all" || state.category === cat.id)
      .map((cat) => {
        const items = cat.items.filter((item) => {
          if (!q) return true;
          const hay = `${item.name} ${item.en || ""} ${item.note || ""} ${cat.name}`.toLowerCase();
          return hay.includes(q);
        });
        if (items.length === 0) return "";
        totalShown += items.length;

        const rows = items
          .map((item) => {
            const price = getItemPrice(item);
            const qty = state.cart[item.id] || 0;
            const badges = [];
            if (item.promo) badges.push(`<span class="badge-promo">優惠</span>`);
            if (item.signature && !item.promo) badges.push(`<span class="badge-sig">推介</span>`);
            if (item.tier) badges.push(`<span class="badge-tier">${data.tierLabels[item.tier]}</span>`);

            return `
            <div class="dish-row">
              <div class="dish-info">
                <div class="dish-name">${escapeHtml(item.name)} ${badges.join("")}</div>
                ${item.en ? `<p class="dish-en">${escapeHtml(item.en)}</p>` : ""}
                ${item.note ? `<p class="dish-en">${escapeHtml(item.note)}</p>` : ""}
              </div>
              <div class="dish-right">
                <div class="dish-price">
                  ${formatMoney(price)}
                  ${item.unit ? `<small>${escapeHtml(item.unit)}</small>` : ""}
                </div>
                <button type="button" class="btn-add ${qty > 0 ? "has-qty" : ""}" data-add="${item.id}" aria-label="加入 ${escapeHtml(item.name)}">
                  ${qty > 0 ? qty : "+"}
                </button>
              </div>
            </div>`;
          })
          .join("");

        return `
        <section class="menu-group" id="cat-${cat.id}">
          <div class="group-header">
            <h3 class="group-title">${escapeHtml(cat.name)} <small>${escapeHtml(cat.en)}</small></h3>
            <span class="group-hours">供應：${escapeHtml(cat.hours)}</span>
          </div>
          ${cat.note ? `<p class="group-note">${escapeHtml(cat.note)}</p>` : ""}
          <div class="dish-grid ${items.length === 1 ? "dish-grid-single" : ""}">${rows}</div>
        </section>`;
      })
      .join("");

    if (totalShown === 0) {
      menuContainer.innerHTML = `
        <div class="empty-state">
          搵唔到「${escapeHtml(state.query)}」相關菜式，試下轉返「全部」或者清走搜尋關鍵字。
        </div>`;
      menuCount.textContent = "顯示 0 款菜式";
    } else {
      menuContainer.innerHTML = groupsHtml;
      menuCount.textContent = `顯示 ${totalShown} 款菜式（${state.day === "weekday" ? "平日價" : "六、日及公眾假期價"}）`;
    }
  }

  function renderCart() {
    const entries = Object.entries(state.cart).filter(([, qty]) => qty > 0);
    const totalItems = entries.reduce((sum, [, qty]) => sum + qty, 0);
    fabBadge.textContent = totalItems;
    drawerDayLabel.textContent =
      state.day === "weekday" ? "按星期一至五價目計算" : "按星期六、日及公眾假期價目計算";
    peopleCountEl.textContent = state.people;

    let foodSum = 0;
    if (entries.length === 0) {
      drawerItems.innerHTML = `<div class="drawer-empty">未加入任何菜式。<br />喺餐牌㩒「＋」就可以幫你計埋茶芥同加一！</div>`;
    } else {
      drawerItems.innerHTML = entries
        .map(([id, qty]) => {
          const item = itemMap.get(id);
          if (!item) return "";
          const unitPrice = getItemPrice(item);
          const sub = unitPrice * qty;
          foodSum += sub;
          return `
          <div class="cart-row">
            <div class="cart-row-info">
              <strong>${escapeHtml(item.name)}</strong>
              <small>${formatMoney(unitPrice)} × ${qty} ＝ ${formatMoney(sub)}</small>
            </div>
            <div class="qty-mini">
              <button type="button" data-dec="${id}" aria-label="減少 ${escapeHtml(item.name)}">−</button>
              <span>${qty}</span>
              <button type="button" data-inc="${id}" aria-label="增加 ${escapeHtml(item.name)}">+</button>
            </div>
          </div>`;
        })
        .join("");
    }

    const teaSum = state.teaRate * state.people;
    const service = (foodSum + teaSum) * 0.1;
    const grandTotal = foodSum + teaSum + service;

    calcFoodEl.textContent = formatMoney(foodSum);
    calcTeaDescEl.textContent = `${state.teaLabel} $${state.teaRate} × ${state.people}位`;
    calcTeaEl.textContent = formatMoney(teaSum);
    calcServiceEl.textContent = formatMoney(service);
    calcTotalEl.textContent = formatMoney(grandTotal);
    calcPerPersonEl.textContent = `${formatMoney(grandTotal / state.people)} / 位`;
  }

  function updateSharePreview() {
    shareTextPreview.textContent = buildShareSummary(false);
  }

  function addItem(id) {
    state.cart[id] = (state.cart[id] || 0) + 1;
    const item = itemMap.get(id);
    if (item) showToast(`已加入：${item.name}`);
    renderMenu();
    renderCart();
  }

  function openDrawer() {
    drawerBackdrop.hidden = false;
    cartDrawer.classList.add("is-open");
    cartDrawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    drawerBackdrop.hidden = true;
    cartDrawer.classList.remove("is-open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }

  function setDay(day) {
    state.day = day;
    document.querySelectorAll(".seg-btn").forEach((btn) => {
      const active = btn.dataset.day === day;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    renderTierStrip();
    renderMenu();
    renderCart();
  }

  function jumpToCategory(catId) {
    state.category = catId;
    state.query = "";
    menuSearch.value = "";
    renderCategoryTabs();
    renderMenu();
    const menuEl = document.getElementById("menu");
    if (menuEl) menuEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Event listeners
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => setDay(btn.dataset.day));
  });

  categoryTabs.addEventListener("click", (e) => {
    const tab = e.target.closest(".cat-tab");
    if (!tab) return;
    state.category = tab.dataset.cat;
    renderCategoryTabs();
    renderMenu();
  });

  menuSearch.addEventListener("input", () => {
    state.query = menuSearch.value;
    if (state.query.trim()) {
      state.category = "all";
      renderCategoryTabs();
    }
    renderMenu();
  });

  menuContainer.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add]");
    if (!addBtn) return;
    addItem(addBtn.dataset.add);
  });

  document.querySelectorAll("[data-id]").forEach((btn) => {
    btn.addEventListener("click", () => addItem(btn.dataset.id));
  });

  document.querySelectorAll("[data-jump-cat]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (el.tagName === "A") e.preventDefault();
      jumpToCategory(el.dataset.jumpCat);
    });
  });

  // Drawer events
  fabCart.addEventListener("click", openDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);
  document.getElementById("btnCloseDrawer").addEventListener("click", closeDrawer);

  drawerItems.addEventListener("click", (e) => {
    const dec = e.target.closest("[data-dec]");
    const inc = e.target.closest("[data-inc]");
    if (dec) {
      const id = dec.dataset.dec;
      if ((state.cart[id] || 0) <= 1) delete state.cart[id];
      else state.cart[id] -= 1;
      renderMenu();
      renderCart();
    } else if (inc) {
      const id = inc.dataset.inc;
      state.cart[id] = (state.cart[id] || 0) + 1;
      renderMenu();
      renderCart();
    }
  });

  document.getElementById("btnPeopleMinus").addEventListener("click", () => {
    if (state.people > 1) {
      state.people -= 1;
      renderCart();
    }
  });

  document.getElementById("btnPeoplePlus").addEventListener("click", () => {
    if (state.people < 24) {
      state.people += 1;
      renderCart();
    }
  });

  teaSessionEl.addEventListener("change", () => {
    const opt = teaSessionEl.options[teaSessionEl.selectedIndex];
    state.teaRate = Number(teaSessionEl.value);
    state.teaLabel = opt.textContent.split("（")[0];
    renderCart();
  });

  document.getElementById("btnClearOrder").addEventListener("click", () => {
    state.cart = {};
    renderMenu();
    renderCart();
    showToast("已清空心水清單");
  });

  document.getElementById("btnCopyOrder").addEventListener("click", () => {
    copyText(buildShareSummary(true), "已複製心水清單同餐廳地址！");
  });

  // Share & copy buttons
  const shareTriggers = ["btnShareTop", "btnQuickShare", "btnShareFooter", "btnCopyPreview"];
  shareTriggers.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("click", () => {
      copyText(buildShareSummary(false), "已複製餐廳介紹，直接貼上俾朋友就得！");
    });
  });

  document.getElementById("btnCopyAddress").addEventListener("click", () => {
    copyText(data.restaurant.addressZh, "已複製地址！");
  });

  // Lightbox
  document.querySelectorAll(".photo-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      lightboxImg.src = btn.dataset.img;
      lightboxImg.alt = btn.dataset.caption || "餐牌相片";
      lightboxCaption.textContent = btn.dataset.caption || "";
      lightbox.hidden = false;
    });
  });

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
  }

  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!lightbox.hidden) closeLightbox();
      else if (cartDrawer.classList.contains("is-open")) closeDrawer();
    }
  });

  // Initial render
  renderTierStrip();
  renderCategoryTabs();
  renderMenu();
  renderCart();
  updateSharePreview();
})();
