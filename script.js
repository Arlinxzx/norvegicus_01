/* NORVEGICUS — script.js
   Catálogo, filtros, modal, WhatsApp, tema, menu mobile e animações de rolagem. */
(() => {
  "use strict";
  document.documentElement.classList.add("js");

  // WhatsApp oficial de pedidos: +55 85 98597-2687
  const WHATSAPP_NUMBER = "5585985972687";
  const INSTAGRAM = "https://instagram.com/_norvegicus";

  /* ---------- Dados dos produtos (preservados do site original) ---------- */
  const products = [
  {
    id: "NVG-01",
    name: "Me come Rici",
    category: "pescoco",
    categoryLabel: "Pescoço",
    price: 68.00,
    badge: "MAIS PEDIDO",
    description: "Gargantilha em material sintético fosco de alta resistência com 9 spikes cônicos de 2,5cm cravados manualmente e fivela metálica pesada.",
    specs: [
      "Material: Sintético fosco 3mm + Spikes em Zamac",
      "Medidas: Regulável de 32cm a 41cm",
      "Acabamento: Níquel escovado anti-oxidação"
    ],
    svg: `
      <svg viewBox="0 0 160 160" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="80" cy="82" rx="54" ry="28" stroke="#f4f4f5" stroke-width="14"/>
        <ellipse cx="80" cy="82" rx="54" ry="28" stroke="#09090b" stroke-width="3"/>
        <!-- Spikes ao redor da choker -->
        <polygon points="80,108 73,134 87,134" fill="#f4f4f5" stroke="#09090b" stroke-width="2.5"/>
        <polygon points="52,103 39,126 55,112" fill="#f4f4f5" stroke="#09090b" stroke-width="2.5"/>
        <polygon points="108,103 121,126 105,112" fill="#f4f4f5" stroke="#09090b" stroke-width="2.5"/>
        <polygon points="30,90 10,105 33,98" fill="#f4f4f5" stroke="#09090b" stroke-width="2.5"/>
        <polygon points="130,90 150,105 127,98" fill="#f4f4f5" stroke="#09090b" stroke-width="2.5"/>
        <rect x="72" y="48" width="16" height="12" fill="#71717a" stroke="#f4f4f5" stroke-width="2"/>
      </svg>
    `
  },
  {
    id: "NVG-02",
    name: "Corrente de Calça Industrial",
    category: "correntes",
    categoryLabel: "Correntes & Cintos",
    price: 75.00,
    badge: "DUPLA CAMADA",
    description: "Corrente dupla de elos grossos soldados com mosquetões reforçados nas pontas e pingente metálico estilo placa industrial.",
    specs: [
      "Material: Aço carbono niquelado pesado",
      "Medidas: Elo maior 58cm / Elo menor 46cm",
      "Fecho: 2 mosquetões gatilho de alta pressão"
    ],
    svg: `
      <svg viewBox="0 0 160 160" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Mosquetões -->
        <rect x="20" y="32" width="16" height="26" rx="6" transform="rotate(-25 20 32)" stroke="#f4f4f5" stroke-width="3.5"/>
        <rect x="122" y="26" width="16" height="26" rx="6" transform="rotate(25 122 26)" stroke="#f4f4f5" stroke-width="3.5"/>
        <!-- Corrente superior -->
        <path d="M32 52 Q80 115 128 48" stroke="#f4f4f5" stroke-width="6" stroke-dasharray="10 6" stroke-linecap="round"/>
        <!-- Corrente inferior mais longa -->
        <path d="M30 56 Q80 152 130 52" stroke="#a1a1aa" stroke-width="5" stroke-dasharray="12 6" stroke-linecap="round"/>
        <!-- Tag metálica -->
        <rect x="73" y="96" width="14" height="24" fill="#f4f4f5" stroke="#09090b" stroke-width="2"/>
      </svg>
    `
  },
  {
    id: "NVG-03",
    name: "Anel Garra de Rato",
    category: "maos-orelhas",
    categoryLabel: "Mãos & Orelhas",
    price: 45.00,
    badge: "ED. LIMITADA",
    description: "Anel escultural com textura bruta oxidada e garras envolventes inspiradas nas patas do Rattus norvegicus.",
    specs: [
      "Material: Liga metálica maciça com banho envelhecido",
      "Medidas: Aro ajustável (numeração 16 ao 24)",
      "Acabamento: Alto contraste preto/prata"
    ],
    svg: `
      <svg viewBox="0 0 160 160" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="80" cy="86" r="34" stroke="#f4f4f5" stroke-width="11"/>
        <circle cx="80" cy="86" r="34" stroke="#09090b" stroke-width="2.5"/>
        <!-- Garras no topo do anel -->
        <path d="M56 58 L46 34 L66 52" fill="#f4f4f5" stroke="#09090b" stroke-width="2.5"/>
        <path d="M74 52 L80 24 L86 52" fill="#f4f4f5" stroke="#09090b" stroke-width="2.5"/>
        <path d="M94 52 L114 34 L104 58" fill="#f4f4f5" stroke="#09090b" stroke-width="2.5"/>
      </svg>
    `
  },
  {
    id: "NVG-04",
    name: "Pulseira Rebites Xerox",
    category: "maos-orelhas",
    categoryLabel: "Mãos & Orelhas",
    price: 49.00,
    badge: "DIY",
    description: "Munhequeira larga com duas fileiras paralelas de rebites piramidais e fechamento duplo por botões de pressão reforçados.",
    specs: [
      "Material: Tira sintética pesada 3,5cm + Rebites pirâmide",
      "Medidas: Dois níveis de ajuste (17cm e 20cm)",
      "Acabamento: Grafite metálico bruto"
    ],
    svg: `
      <svg viewBox="0 0 160 160" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="22" y="54" width="116" height="52" rx="6" fill="#27272a" stroke="#f4f4f5" stroke-width="3"/>
        <!-- Fileira superior de rebites piramidais -->
        <rect x="36" y="63" width="14" height="14" fill="#f4f4f5" stroke="#09090b" stroke-width="2"/>
        <path d="M36 63 L50 77 M50 63 L36 77" stroke="#09090b" stroke-width="1.5"/>
        <rect x="61" y="63" width="14" height="14" fill="#f4f4f5" stroke="#09090b" stroke-width="2"/>
        <path d="M61 63 L75 77 M75 63 L61 77" stroke="#09090b" stroke-width="1.5"/>
        <rect x="86" y="63" width="14" height="14" fill="#f4f4f5" stroke="#09090b" stroke-width="2"/>
        <path d="M86 63 L100 77 M100 63 L86 77" stroke="#09090b" stroke-width="1.5"/>
        <rect x="111" y="63" width="14" height="14" fill="#f4f4f5" stroke="#09090b" stroke-width="2"/>
        <path d="M111 63 L125 77 M125 63 L111 77" stroke="#09090b" stroke-width="1.5"/>
        <!-- Fileira inferior -->
        <rect x="36" y="83" width="14" height="14" fill="#f4f4f5" stroke="#09090b" stroke-width="2"/>
        <path d="M36 83 L50 97 M50 83 L36 97" stroke="#09090b" stroke-width="1.5"/>
        <rect x="61" y="83" width="14" height="14" fill="#f4f4f5" stroke="#09090b" stroke-width="2"/>
        <path d="M61 83 L75 97 M75 83 L61 97" stroke="#09090b" stroke-width="1.5"/>
        <rect x="86" y="83" width="14" height="14" fill="#f4f4f5" stroke="#09090b" stroke-width="2"/>
        <path d="M86 83 L100 97 M100 83 L86 97" stroke="#09090b" stroke-width="1.5"/>
        <rect x="111" y="83" width="14" height="14" fill="#f4f4f5" stroke="#09090b" stroke-width="2"/>
        <path d="M111 83 L125 97 M125 83 L111 97" stroke="#09090b" stroke-width="1.5"/>
      </svg>
    `
  },
  {
    id: "NVG-05",
    name: "Brinco Alfinete Zine (Par)",
    category: "maos-orelhas",
    categoryLabel: "Mãos & Orelhas",
    price: 35.00,
    badge: "PAR",
    description: "Par de brincos assimétricos com alfinete de segurança em aço inox, corrente pendente e mini spike na ponta.",
    specs: [
      "Material: Aço cirúrgico 316L hipoalergênico",
      "Medidas: Comprimento total 6,5cm",
      "Venda: Par completo"
    ],
    svg: `
      <svg viewBox="0 0 160 160" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Alfinete esquerdo -->
        <rect x="44" y="28" width="14" height="54" rx="7" stroke="#f4f4f5" stroke-width="3.5"/>
        <line x1="51" y1="82" x2="51" y2="112" stroke="#f4f4f5" stroke-width="3" stroke-dasharray="5 4"/>
        <polygon points="51,132 45,112 57,112" fill="#f4f4f5"/>
        <!-- Alfinete direito -->
        <rect x="102" y="28" width="14" height="54" rx="7" stroke="#f4f4f5" stroke-width="3.5"/>
        <line x1="109" y1="82" x2="109" y2="112" stroke="#f4f4f5" stroke-width="3" stroke-dasharray="5 4"/>
        <polygon points="109,132 103,112 115,112" fill="#f4f4f5"/>
      </svg>
    `
  },
  {
    id: "NVG-06",
    name: "Cinto Ilhós Duplo",
    category: "correntes",
    categoryLabel: "Correntes & Cintos",
    price: 89.00,
    badge: "PESO PESADO",
    description: "Cinto largo perfurado de ponta a ponta com ilhoses metálicos duplos e fivela de dois pinos para caimento firme.",
    specs: [
      "Material: Fita sintética reforçada 4cm + Ilhós metálico",
      "Medidas: 105cm ou 115cm (furos em toda extensão)",
      "Fivela: Duplo pino em aço escovado"
    ],
    svg: `
      <svg viewBox="0 0 160 160" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 95 L125 45 L142 75 L35 125 Z" fill="#27272a" stroke="#f4f4f5" stroke-width="3"/>
        <!-- Ilhoses duplos ao longo do cinto -->
        <circle cx="48" cy="92" r="4.5" fill="#09090b" stroke="#f4f4f5" stroke-width="2.2"/>
        <circle cx="55" cy="104" r="4.5" fill="#09090b" stroke="#f4f4f5" stroke-width="2.2"/>
        <circle cx="72" cy="81" r="4.5" fill="#09090b" stroke="#f4f4f5" stroke-width="2.2"/>
        <circle cx="79" cy="93" r="4.5" fill="#09090b" stroke="#f4f4f5" stroke-width="2.2"/>
        <circle cx="96" cy="70" r="4.5" fill="#09090b" stroke="#f4f4f5" stroke-width="2.2"/>
        <circle cx="103" cy="82" r="4.5" fill="#09090b" stroke="#f4f4f5" stroke-width="2.2"/>
        <!-- Fivela -->
        <rect x="118" y="40" width="24" height="36" rx="3" transform="rotate(-25 118 40)" stroke="#f4f4f5" stroke-width="3.5"/>
      </svg>
    `
  }
];

  /* Fotos reais: arquivo de cada produto, ligado ao CÓDIGO (não à posição na lista).
     Para renomear/trocar uma foto, edite apenas esta linha. Sem a foto, aparece a ilustração SVG. */
  const PHOTO_DIR = "assets/produtos/";
  const PHOTOS = {
    "NVG-01": "acessorio 1.png", "NVG-02": "acessorio 2.png", "NVG-03": "acessorio 3.png",
    "NVG-04": "acessorio 4.png", "NVG-05": "acessorio 5.png", "NVG-06": "acessorio 6.png"
  };
  const photoSrc = (p) => PHOTOS[p.id] ? encodeURI(PHOTO_DIR + PHOTOS[p.id]) : "";
  // Foto do produto + ilustração de reserva (mostrada se a foto não existir ou falhar)
  function artwork(p) {
    const src = photoSrc(p);
    return (src ? `<img class="product-photo" src="${src}" alt="${p.name}" loading="lazy" decoding="async">` : "") +
      `<div class="product-placeholder"${src ? " hidden" : ""}>${p.svg}<span class="soon">[ FOTO REAL EM BREVE ]</span></div>`;
  }
  // 'error' não propaga: captura na fase de captura para trocar a foto quebrada pela ilustração
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (img && img.matches && img.matches("img.product-photo")) {
      img.hidden = true;
      const ph = img.nextElementSibling; if (ph) ph.hidden = false;
    }
  }, true);

  // Produtos em destaque (usam os selos já existentes no catálogo)
  const FEATURED = ["NVG-01"];

  const $ = (s) => document.querySelector(s);
  const formatBRL = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DEFAULT_SIZE = "Padrão Ajustável", MAX_QTY = 99, NOTE_MAX = 500, CART_KEY = "norvegicus_cart_v1";
  const grid = $("#productsGrid"), modal = $("#productModal");
  let current = null, lastFocus = null;

  /* ---------- WhatsApp ---------- */
  const openWhats = (msg) =>
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");

  /* ---------- Catálogo ---------- */
  function renderProducts(filter = "todos") {
    const list = filter === "todos" ? products : products.filter((p) => p.category === filter);
    grid.innerHTML = list.map((p, i) => `
      <article class="card${FEATURED.includes(p.id) ? " featured" : ""}" data-id="${p.id}" style="animation-delay:${i * 70}ms"
               tabindex="0" role="button" aria-label="Ver detalhes: ${p.name}">
        <div class="art">
          <span class="badge">${p.badge}</span><span class="pid">${p.id}</span>
          ${artwork(p)}
        </div>
        <div class="card-body">
          <div class="crow"><span class="cat">${p.categoryLabel}</span><svg class="ctag" viewBox="0 0 100 100" aria-hidden="true" style="--tr:${[-8, 10, -16][i % 3]}deg"><use href="#${["crown", "cross", "spiral"][i % 3]}"/></svg></div>
          <h3>${p.name}</h3>
          <p>${p.description}</p>
        </div>
        <div class="card-foot">
          <span class="card-price">${formatBRL(p.price)}</span>
          <div class="card-btns">
            <button type="button" class="btn btn-sm" data-act="details">Detalhes</button>
            <button type="button" class="btn btn-sm btn-solid" data-add="${p.id}" aria-label="Adicionar ${p.name} ao carrinho">+ Carrinho</button>
          </div>
        </div>
      </article>`).join("");
  }

  grid.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) { addToCart(add.dataset.add, DEFAULT_SIZE, 1, add); return; }
    const card = e.target.closest("[data-id]");
    if (card) openModal(products.find((p) => p.id === card.dataset.id), card);
  });
  grid.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-id]")) {
      e.preventDefault(); e.target.click();
    }
  });

  $("#filterBar").addEventListener("click", (e) => {
    const btn = e.target.closest(".pill"); if (!btn) return;
    document.querySelectorAll(".pill").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
    btn.classList.add("active"); btn.setAttribute("aria-pressed", "true");
    renderProducts(btn.dataset.filter);
  });

  /* ---------- Modal ---------- */
  function openModal(p, trigger) {
    if (!p) return;
    current = p; lastFocus = trigger || document.activeElement;
    $("#modalArtwork").innerHTML = artwork(p);
    $("#modalCode").textContent = p.id;
    $("#modalCategory").textContent = p.categoryLabel;
    $("#modalTitle").textContent = p.name;
    $("#modalPrice").textContent = formatBRL(p.price);
    $("#modalDescription").textContent = p.description;
    $("#modalSizeSelect").value = "Padrão Ajustável";
    $("#modalSpecs").innerHTML = p.specs.map((s) => `<li>${s}</li>`).join("");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#closeModalBtn").focus();
  }
  function closeModal() {
    modal.hidden = true; current = null;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $("#closeModalBtn").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (!modal.hidden) closeModal(); else if (cartOpen) closeCart(); closeMenu(); }
    // prende o foco dentro do modal
    if (e.key === "Tab" && !modal.hidden) {
      const f = [...modal.querySelectorAll("button,select")];
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  $("#modalWhatsAppBtn").addEventListener("click", () => {
    if (!current) return;
    openWhats(
      `Salve, NORVEGICUS! Tenho interesse na peça:\n` +
      `• Item: ${current.name} (${current.id})\n` +
      `• Valor: ${formatBRL(current.price)}\n` +
      `• Ajuste: ${$("#modalSizeSelect").value}\n` +
      `Como funciona a entrega/envio?`
    );
  });
  $("#customOrderWhatsApp").addEventListener("click", () =>
    openWhats("Salve, NORVEGICUS! Quero fazer uma encomenda sob medida de acessório underground."));
  $("#footerWhatsApp").addEventListener("click", (e) => {
    e.preventDefault(); openWhats("Salve, NORVEGICUS! Vim pelo site.");
  });

  /* ---------- Tema (destaque Vermelho <-> Creme) ---------- */
  const root = document.documentElement, label = $("#themeLabel");
  $("#themeToggleBtn").addEventListener("click", () => {
    const xerox = root.dataset.theme === "xerox";
    if (xerox) { delete root.dataset.theme; label.textContent = "VERMELHO"; }
    else { root.dataset.theme = "xerox"; label.textContent = "CREME"; }
  });

  /* ---------- Menu mobile ---------- */
  const nav = $("#nav"), burger = $("#menuBtn");
  function closeMenu() { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Abrir menu"); }
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });

  /* ---------- Letras recortadas de revista (ransom) ---------- */
  document.querySelectorAll("[data-ransom]").forEach((el) => {
    const text = el.textContent.trim(); let i = 0;
    el.setAttribute("aria-label", text);
    el.innerHTML = text.split(" ").map((w) => `<span class="rw" aria-hidden="true">${[...w].map((ch) => `<span class="rl r${(i++ * 5 + 1) % 6}">${ch}</span>`).join("")}</span>`).join(" ");
  });

  /* ---------- Links de categoria no menu ---------- */
  document.querySelectorAll("[data-cat]").forEach((a) => a.addEventListener("click", () => {
    const pill = document.querySelector(`.pill[data-filter="${a.dataset.cat}"]`);
    if (pill) pill.click();
    closeMenu();
  }));
  $("#contactWhatsApp").addEventListener("click", () => openWhats("Salve, NORVEGICUS! Vim pelo site."));

  /* ---------- Intervenções ao rolar (parallax leve, desligado com movimento reduzido) ---------- */
  if (!reduceMotion) {
    let tick = false;
    addEventListener("scroll", () => {
      if (tick) return; tick = true;
      requestAnimationFrame(() => { root.style.setProperty("--sy", scrollY); tick = false; });
    }, { passive: true });
  }

  /* ---------- Cabeçalho ao rolar + revelação ---------- */
  const header = $("#header");
  addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 20), { passive: true });

  const els = document.querySelectorAll(".reveal, .collage, .spray, .slap, .write");
  if (reduceMotion || !("IntersectionObserver" in window)) els.forEach((el) => el.classList.add("in"));
  else {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.12 });
    els.forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 90}ms`; io.observe(el); });
  }

  /* =====================================================================
     CARRINHO — estado, persistência (localStorage), render e WhatsApp
     Preços sempre vêm do cadastro `products` (nunca do localStorage).
     ===================================================================== */
  const cents = (p) => Math.round(p * 100);
  const money = (c) => "R$ " + (c / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const clampQty = (n) => Math.min(MAX_QTY, Math.max(1, Math.floor(Number(n)) || 1));
  const keyOf = (id, size) => id + "|" + size;
  const cart = { items: [], note: "" };
  let cartOpen = false, toastTimer = null, cartTrigger = null;

  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
      (Array.isArray(raw.items) ? raw.items : []).forEach((it) => {
        if (!products.some((p) => p.id === it.id)) return;
        const size = typeof it.size === "string" ? it.size.slice(0, 80) : DEFAULT_SIZE;
        const ex = cart.items.find((x) => keyOf(x.id, x.size) === keyOf(it.id, size));
        if (ex) ex.qty = clampQty(ex.qty + it.qty); else cart.items.push({ id: it.id, size, qty: clampQty(it.qty) });
      });
      cart.note = typeof raw.note === "string" ? raw.note.slice(0, NOTE_MAX) : "";
    } catch (_) { /* armazenamento indisponível ou corrompido: começa vazio */ }
  }
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (_) {}
  }
  const lines = () => cart.items.map((it) => {
    const p = products.find((x) => x.id === it.id);
    return { it, p, unit: cents(p.price), sub: cents(p.price) * it.qty };
  });
  const totalCents = () => lines().reduce((s, l) => s + l.sub, 0);
  const totalQty = () => cart.items.reduce((s, i) => s + i.qty, 0);

  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }
  function bump(el) {
    if (!el || reduceMotion) return;
    el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
  }

  function addToCart(id, size = DEFAULT_SIZE, qty = 1, btn) {
    const p = products.find((x) => x.id === id); if (!p) return;
    const ex = cart.items.find((x) => keyOf(x.id, x.size) === keyOf(id, size));
    if (ex) ex.qty = clampQty(ex.qty + qty); else cart.items.push({ id, size, qty: clampQty(qty) });
    saveCart(); renderCart();
    bump($("#cartBtn")); bump($("#cartCount"));
    toast(`+1 ${p.name.toUpperCase()} NO CARRINHO`);
    if (btn && btn.classList) {
      const old = btn.textContent; btn.textContent = "✓ Adicionado"; btn.classList.add("added");
      setTimeout(() => { btn.textContent = old; btn.classList.remove("added"); }, 1100);
    }
  }
  function changeQty(key, delta) {
    const it = cart.items.find((x) => keyOf(x.id, x.size) === key); if (!it) return;
    it.qty = clampQty(it.qty + delta);
    saveCart(); renderCart(key);
  }
  function removeItem(key) {
    const li = document.querySelector(`[data-key="${CSS.escape(key)}"]`);
    const done = () => { cart.items = cart.items.filter((x) => keyOf(x.id, x.size) !== key); saveCart(); renderCart(); };
    if (li && !reduceMotion) { li.classList.add("removing"); setTimeout(done, 260); } else done();
  }

  function renderCart(bumpKey) {
    const ls = lines(), n = totalQty(), empty = ls.length === 0;
    $("#cartCount").textContent = n > 99 ? "99+" : n;
    $("#cartCount").classList.toggle("on", n > 0);
    $("#cartHeadCount").textContent = `(${n})`;
    $("#cartBtn").setAttribute("aria-label", n ? `Abrir carrinho, ${n} ${n === 1 ? "item" : "itens"}` : "Abrir carrinho, vazio");
    $("#cartEmpty").hidden = !empty;
    $("#cartExtra").hidden = empty;
    $("#checkoutBtn").disabled = empty;
    $("#clearBtn").hidden = empty;
    $("#cartList").innerHTML = ls.map(({ it, p, unit, sub }) => {
      const k = keyOf(it.id, it.size);
      return `<li class="cart-item" data-key="${k}">
        <div class="thumb">${artwork(p)}</div>
        <div class="ci-main">
          <h3>${p.name}</h3>
          ${it.size !== DEFAULT_SIZE ? `<p class="ci-size">${it.size}</p>` : ""}
          <p class="ci-unit">${money(unit)} cada</p>
          <div class="qty" role="group" aria-label="Quantidade de ${p.name}">
            <button type="button" data-qty="-1" aria-label="Diminuir quantidade">−</button>
            <output class="${bumpKey === k ? "bump" : ""}">${it.qty}</output>
            <button type="button" data-qty="1" aria-label="Aumentar quantidade" ${it.qty >= MAX_QTY ? "disabled" : ""}>+</button>
          </div>
        </div>
        <div class="ci-side"><button type="button" class="rm" data-rm aria-label="Remover ${p.name}">✕</button><strong class="${bumpKey === k ? "bump" : ""}">${money(sub)}</strong></div>
      </li>`;
    }).join("");
    const tot = $("#cartTotal"); tot.textContent = money(totalCents()); bump(tot);
  }

  /* Mensagem automática para o WhatsApp (formato definido pela loja) */
  function buildMessage() {
    const L = "━━━━━━━━━━━━━━━━";
    const out = ["PEDIDO — NORVEGICUS", L, "", "Olá! Gostaria de realizar o seguinte pedido:", "", "PRODUTOS:", ""];
    lines().forEach(({ it, p, unit, sub }) => {
      out.push(p.name);
      if (it.size !== DEFAULT_SIZE) out.push(`Ajuste: ${it.size}`);
      out.push(`Quantidade: ${it.qty}`, `Preço unitário: ${money(unit)}`, `Subtotal: ${money(sub)}`, "");
    });
    out.push(L, "", `VALOR TOTAL: ${money(totalCents())}`, "", "NOTA PERSONALIZADA:",
      cart.note.trim() || "Nenhuma observação", "", L, "",
      "Gostaria de confirmar a disponibilidade e combinar a forma de pagamento e entrega.", "", "Obrigado!");
    return out.join("\n");
  }
  function checkout() {
    const st = $("#checkoutStatus");
    if (!cart.items.length) { st.textContent = "Adicione ao menos um produto antes de finalizar."; return; }
    const btn = $("#checkoutBtn"); bump(btn); btn.classList.add("sending");
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`;
    const w = window.open(url, "_blank", "noopener,noreferrer");
    if (!w) location.href = url;
    st.textContent = "Abrindo o WhatsApp… Seu pedido só vale depois da confirmação da equipe, que combina frete e pagamento na conversa. O carrinho foi mantido.";
    setTimeout(() => btn.classList.remove("sending"), 900);
  }

  /* Abrir / fechar painel */
  function openCart(trigger) {
    cartTrigger = trigger || document.activeElement; cartOpen = true;
    $("#cartOverlay").hidden = false; closeMenu();
    const d = $("#cartDrawer"); d.removeAttribute("inert"); requestAnimationFrame(() => d.classList.add("open"));
    $("#cartBtn").setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden"; $("#cartClose").focus();
  }
  function closeCart() {
    cartOpen = false; const d = $("#cartDrawer");
    d.classList.remove("open"); d.setAttribute("inert", ""); $("#cartOverlay").hidden = true;
    $("#cartBtn").setAttribute("aria-expanded", "false"); $("#clearConfirm").hidden = true;
    document.body.style.overflow = ""; if (cartTrigger && cartTrigger.focus) cartTrigger.focus();
  }
  $("#cartBtn").addEventListener("click", (e) => openCart(e.currentTarget));
  $("#cartClose").addEventListener("click", closeCart);
  $("#cartOverlay").addEventListener("click", closeCart);
  document.querySelectorAll("[data-close-cart]").forEach((b) => b.addEventListener("click", () => {
    closeCart();
    if (b.closest(".cart-empty") || b.textContent.includes("Continuar")) location.hash = "#catalogo";
  }));
  $("#cartList").addEventListener("click", (e) => {
    const li = e.target.closest("[data-key]"); if (!li) return;
    const q = e.target.closest("[data-qty]");
    if (q) changeQty(li.dataset.key, Number(q.dataset.qty));
    else if (e.target.closest("[data-rm]")) removeItem(li.dataset.key);
  });
  $("#checkoutBtn").addEventListener("click", checkout);
  $("#clearBtn").addEventListener("click", () => { $("#clearConfirm").hidden = false; $("#clearYes").focus(); });
  $("#clearNo").addEventListener("click", () => { $("#clearConfirm").hidden = true; $("#clearBtn").focus(); });
  $("#clearYes").addEventListener("click", () => {
    cart.items = []; cart.note = ""; $("#orderNote").value = ""; $("#noteCount").textContent = `0/${NOTE_MAX}`;
    $("#clearConfirm").hidden = true; $("#checkoutStatus").textContent = ""; saveCart(); renderCart(); toast("CARRINHO LIMPO");
  });
  const noteEl = $("#orderNote");
  noteEl.addEventListener("input", () => {
    cart.note = noteEl.value.slice(0, NOTE_MAX);
    $("#noteCount").textContent = `${cart.note.length}/${NOTE_MAX}`; saveCart();
  });
  $("#modalAddBtn").addEventListener("click", () => {
    if (!current) return;
    addToCart(current.id, $("#modalSizeSelect").value); closeModal();
  });
  // foco preso dentro do painel
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Tab" || !cartOpen) return;
    const f = [...$("#cartDrawer").querySelectorAll("button:not([disabled]),textarea,a")].filter((x) => x.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  // sincroniza entre abas
  addEventListener("storage", (e) => { if (e.key === CART_KEY) { cart.items = []; loadCart(); noteEl.value = cart.note; renderCart(); } });

  loadCart(); noteEl.value = cart.note; $("#noteCount").textContent = `${cart.note.length}/${NOTE_MAX}`;
  renderCart();
  renderProducts();
})();

