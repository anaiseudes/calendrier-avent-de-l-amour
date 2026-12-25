(() => {
  const cfg = window.CALENDAR_CONFIG;
  const params = new URLSearchParams(location.search);

  /* ---------- Dates ---------- */
  const parseLocal = (s) => {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  // ?today=2026-12-12 pour simuler une date, ?unlock=all pour tout débloquer
  const now = params.get("today") ? parseLocal(params.get("today")) : new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const unlockAll = params.get("unlock") === "all";
  const start = parseLocal(cfg.startDate);

  const dateOf = (n) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + n - 1);
  const sameDay = (a, b) => a.getTime() === b.getTime();
  const fmt = (d) => d.toLocaleDateString("fr-FR", { day: "numeric", month: "long" });

  /* ---------- Cases déjà ouvertes (mémorisées dans le navigateur) ---------- */
  const KEY = "avent-opened";
  const loadOpened = () => {
    try { return new Set(JSON.parse(localStorage.getItem(KEY) || "[]")); }
    catch { return new Set(); }
  };
  const saveOpened = (set) => {
    try { localStorage.setItem(KEY, JSON.stringify([...set])); } catch {}
  };
  const opened = loadOpened();

  /* ---------- Image de secours si un fichier est absent ---------- */
  const placeholder = (label, hue) =>
    "data:image/svg+xml;utf8," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
         <rect width="200" height="200" fill="hsl(${hue} 45% 32%)"/>
         <text x="100" y="118" font-size="64" text-anchor="middle" fill="hsl(${hue} 60% 85%)"
               font-family="Georgia,serif">${label}</text>
       </svg>`);
  const withFallback = (img, label, hue) => {
    img.addEventListener("error", () => {
      img.onerror = null;
      img.src = placeholder(label, hue);
    }, { once: true });
  };

  /* ---------- En-tête ---------- */
  document.getElementById("title").textContent = cfg.title;
  document.getElementById("subtitle").textContent = cfg.subtitle;
  document.title = cfg.title;

  /* ---------- Grille ---------- */
  const grid = document.getElementById("grid");

  // Hasard "stable" : même désordre à chaque visite
  const rand = (seed) => {
    const x = Math.sin(seed * 9301 + 49297) * 233280;
    return x - Math.floor(x);
  };
  const between = (seed, min, max) => min + rand(seed) * (max - min);

  // Ordre d'affichage mélangé (comme un vrai calendrier de l'Avent)
  const order = cfg.days.map((_, i) => i).sort((a, b) => rand(a + 101) - rand(b + 101));

  cfg.days.forEach((day, i) => {
    const n = i + 1;
    const date = dateOf(n);
    const unlocked = unlockAll || today >= date;
    const isToday = sameDay(today, date);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tile" + (unlocked ? " open" : " locked") + (isToday ? " today" : "");
    btn.disabled = !unlocked;
    btn.dataset.day = n;
    btn.style.order = order.indexOf(i);
    btn.style.setProperty("--rot", between(n * 3 + 1, -14, 14).toFixed(1) + "deg");
    btn.style.setProperty("--fx", between(n * 3 + 2, -1, 1).toFixed(2));
    btn.style.setProperty("--fy", between(n * 3 + 3, -1, 1).toFixed(2));
    btn.style.setProperty("--size", between(n * 7 + 5, 0.74, 0.92).toFixed(2));
    btn.setAttribute(
      "aria-label",
      unlocked ? `Jour ${n} : ouvrir le dessin` : `Jour ${n} : disponible le ${fmt(date)}`
    );
    if (!unlocked) btn.title = `Disponible le ${fmt(date)}`;

    const img = document.createElement("img");
    img.className = "art";
    img.alt = "";
    img.loading = "lazy";
    img.src = day.drawing;
    withFallback(img, "🎄", (n * 37) % 360);

    const num = document.createElement("span");
    num.className = "num";
    num.textContent = n;

    const piece = document.createElement("span");
    piece.className = "piece";
    piece.append(img, num);
    btn.append(piece);

    if (unlocked && opened.has(n)) {
      btn.classList.add("seen");
    }

    if (unlocked) btn.addEventListener("click", () => openModal(n, btn));
    grid.append(btn);
  });

  /* ---------- Popup ---------- */
  const modal = document.getElementById("modal");
  const mKicker = document.getElementById("modal-kicker");
  const mTitle = document.getElementById("modal-title");
  const mGallery = document.getElementById("modal-gallery");
  const mText = document.getElementById("modal-text");

  // Image « spoiler » en Markdown : ![spoiler: légende](image.jpg) → cachée jusqu'au clic
  marked.use({
    renderer: {
      image(href, title, text) {
        if (!text.startsWith("spoiler:")) return false;
        const alt = text.slice("spoiler:".length).trim().replaceAll('"', "&quot;");
        return `<details class="spoiler"><summary>Cliquer pour révéler la photo</summary><img src="${href}" alt="${alt}" loading="lazy"></details>`;
      }
    }
  });

  // Cases à cocher d'une popup (<input type="checkbox" data-persist="id">) : l'état est gardé dans ce navigateur (localStorage)
  function persistCheckboxes() {
    const CK = "avent-checkboxes";
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(CK) || "{}"); } catch {}
    mText.querySelectorAll('input[type="checkbox"][data-persist]').forEach((cb) => {
      const k = cb.dataset.persist;
      if (k in saved) cb.checked = !!saved[k];
      cb.addEventListener("change", () => {
        saved[k] = cb.checked;
        try { localStorage.setItem(CK, JSON.stringify(saved)); } catch {}
      });
    });
  }

  // Popup en Markdown : chargée à l'ouverture (le plus récent clic gagne)
  let loadId = 0;
  async function loadPopup(day, id) {
    mText.innerHTML = `<p class="loading">✨ …</p>`;
    try {
      const res = await fetch(day.popup);
      if (!res.ok) throw new Error(res.status);
      const html = marked.parse(await res.text()).replace(/<img(?![^>]*loading=)/g, '<img loading="lazy"');
      if (id === loadId) { mText.innerHTML = html; persistCheckboxes(); }
    } catch (e) {
      if (id !== loadId) return;
      mText.innerHTML = location.protocol === "file:"
        ? "<p>Ouvre le site via un serveur web (pas en double-cliquant sur index.html) pour afficher cette popup.</p>"
        : "<p>Oups, cette popup n'a pas pu être chargée.</p>";
    }
  }

  /* ---------- Statistiques de clics (GoatCounter) ---------- */
  // Actif seulement en production : pas en local, ni avec ?today= / ?unlock= (tests)
  const isProd = !["localhost", "127.0.0.1", ""].includes(location.hostname);
  const isTest = params.has("today") || params.has("unlock");
  if (cfg.goatcounter && isProd && !isTest) {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.dataset.goatcounter = `https://${cfg.goatcounter}.goatcounter.com/count`;
    document.head.append(s);
  }
  const trackOpen = (n) => {
    if (!cfg.goatcounter || !isProd || isTest) return;
    try {
      window.goatcounter?.count?.({
        path: `jour-${String(n).padStart(2, "0")}`,
        title: `Jour ${n} ouvert`,
        event: true
      });
    } catch {}
  };

  function openModal(n, tile) {
    const day = cfg.days[n - 1];
    const id = ++loadId;
    trackOpen(n);

    mKicker.textContent = `Jour ${n} · ${fmt(dateOf(n))}`;
    mTitle.textContent = day.title || `Jour ${n}`;
    modal.classList.toggle("letter", day.theme === "letter");
    if (day.popup) loadPopup(day, id);
    else mText.innerHTML = day.text || "";

    mGallery.replaceChildren();
    (day.popup ? [] : day.images || []).forEach((src, k) => {
      const img = document.createElement("img");
      img.alt = `${day.title || "Jour " + n} — image ${k + 1}`;
      img.src = src;
      withFallback(img, "Image", (n * 37 + k * 50) % 360);
      mGallery.append(img);
    });
    mGallery.hidden = !(!day.popup && day.images && day.images.length);

    modal.showModal();
    modal.querySelector("article").scrollTop = 0;

    opened.add(n);
    saveOpened(opened);
    tile.classList.add("seen");
  }

  document.getElementById("close").addEventListener("click", () => modal.close());
  // Clic en dehors de la carte (sur le fond) = fermer
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
})();
