(() => {
  "use strict";

  const PROFILE = window.PROFILE;
  const PROJECTS = window.PROJECTS || [];
  const isTouch = window.matchMedia("(hover: none)").matches;
  const isSmall = () => window.innerWidth < 700;

  /* ───────────── Icons (original SVGs, 48×48) ───────────── */
  const ICONS = {
    user: `<svg viewBox="0 0 48 48"><defs><linearGradient id="gU" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d6e4f7"/></linearGradient></defs><rect x="6" y="4" width="32" height="40" rx="3" fill="url(#gU)" stroke="#5b7fb5" stroke-width="2"/><circle cx="22" cy="18" r="6" fill="#f2b37b" stroke="#a76a3b"/><path d="M11 36c1-7 6-10 11-10s10 3 11 10z" fill="#2f6bd3" stroke="#1d4a9c"/><circle cx="37" cy="37" r="9" fill="#2fa84f" stroke="#1d6e33" stroke-width="1.5"/><path d="M37 32v1.5M37 35.5v6" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    pulse: `<svg viewBox="0 0 48 48"><defs><linearGradient id="gP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3f8f"/><stop offset="1" stop-color="#14163d"/></linearGradient></defs><rect x="3" y="7" width="42" height="30" rx="3" fill="url(#gP)" stroke="#0d0f2c" stroke-width="2"/><polyline points="7,25 15,25 19,15 24,32 29,19 32,25 41,25" fill="none" stroke="#5cf28a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><rect x="18" y="37" width="12" height="4" fill="#9aa3b5"/><rect x="12" y="41" width="24" height="3" rx="1.5" fill="#c7cede" stroke="#7d869a"/></svg>`,
    camera: `<svg viewBox="0 0 48 48"><defs><linearGradient id="gC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6470"/><stop offset="1" stop-color="#25292f"/></linearGradient><radialGradient id="gL" cx=".4" cy=".35"><stop offset="0" stop-color="#9fd0ff"/><stop offset=".5" stop-color="#2a4f86"/><stop offset="1" stop-color="#0b1730"/></radialGradient></defs><rect x="14" y="9" width="12" height="6" rx="1.5" fill="#3a3f47"/><rect x="3" y="13" width="42" height="28" rx="4" fill="url(#gC)" stroke="#16191d" stroke-width="2"/><rect x="3" y="20" width="42" height="14" fill="#c9a26b" opacity=".9"/><circle cx="24" cy="27" r="10" fill="#1a1d22" stroke="#aab2bf" stroke-width="2"/><circle cx="24" cy="27" r="6.5" fill="url(#gL)"/><rect x="36" y="16" width="5" height="3" rx="1" fill="#e9eef5"/></svg>`,
    folder: `<svg viewBox="0 0 48 48"><defs><linearGradient id="gF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a3"/><stop offset="1" stop-color="#f2be3b"/></linearGradient></defs><path d="M4 12a3 3 0 0 1 3-3h11l4 4h19a3 3 0 0 1 3 3v3H4z" fill="#e2a823" stroke="#b07d12" stroke-width="1.5"/><path d="M3 18h42l-3 22a3 3 0 0 1-3 2.5H9A3 3 0 0 1 6 40z" fill="url(#gF)" stroke="#b07d12" stroke-width="1.5"/></svg>`,
    globe: `<svg viewBox="0 0 48 48"><defs><radialGradient id="gG" cx=".35" cy=".3"><stop offset="0" stop-color="#bfe6ff"/><stop offset="1" stop-color="#1f6fd1"/></radialGradient></defs><circle cx="24" cy="24" r="19" fill="url(#gG)" stroke="#164f9c" stroke-width="2"/><path d="M14 13c4 2 3 6 7 7s3 6 0 8-1 6-4 8M30 8c-2 4 2 6 5 6s5 4 3 7-6 1-7 5 3 6 1 9" fill="none" stroke="#3fae3f" stroke-width="4" stroke-linecap="round"/></svg>`,
    github: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#24292f"/><path fill="#fff" d="M24 11a13 13 0 0 0-4.1 25.3c.65.12.9-.28.9-.62v-2.3c-3.6.8-4.4-1.7-4.4-1.7-.6-1.5-1.4-1.9-1.4-1.9-1.2-.8.1-.8.1-.8 1.3.1 2 1.3 2 1.3 1.2 2 3 1.4 3.8 1.1.1-.8.4-1.4.8-1.7-2.9-.3-5.9-1.4-5.9-6.4 0-1.4.5-2.6 1.3-3.5-.1-.3-.6-1.7.1-3.4 0 0 1.1-.4 3.6 1.3a12.4 12.4 0 0 1 6.5 0c2.5-1.7 3.6-1.3 3.6-1.3.7 1.8.3 3.1.1 3.4.8.9 1.3 2.1 1.3 3.5 0 5-3 6.1-5.9 6.4.5.4.9 1.2.9 2.4v3.6c0 .35.24.75.9.62A13 13 0 0 0 24 11z"/></svg>`,
    bluesky: `<svg viewBox="0 0 48 48"><rect x="3" y="3" width="42" height="42" rx="10" fill="#1185fe"/><path fill="#fff" d="M15.4 13.4c3.4 2.5 7 7.6 8.6 10.4 1.6-2.8 5.2-7.9 8.6-10.4 2.4-1.8 6.4-3.2 6.4 1.3 0 .9-.5 7.5-.8 8.6-1 3.8-4.9 4.8-8.3 4.2 6 1 7.5 4.4 4.2 7.8-6.2 6.4-8.9-1.6-9.6-3.6l-.5-1.5-.5 1.5c-.7 2-3.4 10-9.6 3.6-3.3-3.4-1.8-6.8 4.2-7.8-3.4.6-7.3-.4-8.3-4.2-.3-1.1-.8-7.7-.8-8.6 0-4.5 4-3.1 6.4-1.3z"/></svg>`,
    instagram: `<svg viewBox="0 0 48 48"><defs><linearGradient id="gI" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#fdb84a"/><stop offset=".45" stop-color="#e8336b"/><stop offset="1" stop-color="#6a3fd0"/></linearGradient></defs><rect x="4" y="4" width="40" height="40" rx="11" fill="url(#gI)"/><rect x="12" y="12" width="24" height="24" rx="7" fill="none" stroke="#fff" stroke-width="3"/><circle cx="24" cy="24" r="5.5" fill="none" stroke="#fff" stroke-width="3"/><circle cx="31.5" cy="16.5" r="1.8" fill="#fff"/></svg>`,
    youtube: `<svg viewBox="0 0 48 48"><rect x="3" y="9" width="42" height="30" rx="9" fill="#f00"/><path d="M20 17.5v13L31 24z" fill="#fff"/></svg>`,
    linkedin: `<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="6" fill="#0a66c2"/><rect x="11" y="20" width="6" height="17" fill="#fff"/><circle cx="14" cy="13.5" r="3.5" fill="#fff"/><path fill="#fff" d="M21 20h5.7v2.4c.9-1.6 2.9-2.9 5.6-2.9 5 0 5.7 3.3 5.7 7.4V37h-6v-8.7c0-2 0-4.2-2.6-4.2s-2.9 2-2.9 4V37H21z"/></svg>`,
    mail: `<svg viewBox="0 0 48 48"><defs><linearGradient id="gM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dbe5f3"/></linearGradient></defs><rect x="4" y="10" width="40" height="28" rx="3" fill="url(#gM)" stroke="#6a86b4" stroke-width="2"/><path d="M5 12l19 15 19-15" fill="none" stroke="#6a86b4" stroke-width="2"/><circle cx="37" cy="34" r="7" fill="#e8483b" stroke="#a62a20"/><path d="M34 34h6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    doc: `<svg viewBox="0 0 48 48"><path d="M10 4h20l9 9v31H10z" fill="#fff" stroke="#6a86b4" stroke-width="2"/><path d="M30 4v9h9" fill="#dbe5f3" stroke="#6a86b4" stroke-width="2"/><path d="M15 20h18M15 26h18M15 32h12" stroke="#7d9ccc" stroke-width="2"/></svg>`,
    contact: `<svg viewBox="0 0 48 48"><rect x="5" y="8" width="38" height="32" rx="3" fill="#fff8d8" stroke="#b39a4a" stroke-width="2"/><circle cx="17" cy="21" r="5" fill="#f2b37b" stroke="#a76a3b"/><path d="M9 34c1-5 4-7 8-7s7 2 8 7z" fill="#2f6bd3"/><path d="M29 18h10M29 24h10M29 30h7" stroke="#8b7a3c" stroke-width="2"/></svg>`,
  };

  // Each inline SVG gets unique gradient ids, so icons inside hidden
  // elements (e.g. a closed Start menu) can't break visible copies.
  let iconSeq = 0;
  const iconHTML = (name, cls = "") => {
    if (!ICONS[name]) return `<span class="ico ${cls}" aria-hidden="true"><img src="${name}" alt="" /></span>`;
    const n = ++iconSeq;
    const svg = ICONS[name].replace(/id="(\w+)"/g, `id="$1_${n}"`).replace(/url\(#(\w+)\)/g, `url(#$1_${n})`);
    return `<span class="ico ${cls}" aria-hidden="true">${svg}</span>`;
  };

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ───────────── Apps (things that open in windows) ───────────── */
  const APPS = {};

  APPS["about-me"] = {
    id: "about-me",
    title: "About Me",
    icon: "user",
    width: 640,
    height: 560,
    render: () => `
      <div class="about">
        <div class="about-card">
          <img src="${PROFILE.photo}" alt="Portrait of ${esc(PROFILE.name)}" class="about-photo" />
          <div>
            <h1>${esc(PROFILE.name)}</h1>
            <p class="about-title">${esc(PROFILE.title)}</p>
            <div class="about-links">
              ${PROFILE.contacts
                .map(
                  (c) => `<a class="chip" href="${c.url}" ${c.url.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${iconHTML(c.icon, "ico-sm")}<span>${esc(c.label)}</span></a>`
                )
                .join("")}
            </div>
          </div>
        </div>
        <fieldset class="xp-group">
          <legend>Hi there!</legend>
          ${PROFILE.bio.map((p) => `<p>${p}</p>`).join("")}
        </fieldset>
        <fieldset class="xp-group">
          <legend>My projects</legend>
          <div class="mini-icons">
            ${PROJECTS.map((p) => `<button type="button" class="mini-icon" data-open="${p.id}">${iconHTML(p.icon)}<span>${esc(p.title)}</span></button>`).join("")}
          </div>
        </fieldset>
      </div>`,
  };

  APPS["my-projects"] = {
    id: "my-projects",
    title: "My Projects",
    icon: "folder",
    width: 560,
    height: 380,
    render: () => `
      <div class="explorer">
        ${addressBar("C:\\Ethan\\My Projects")}
        <div class="folder-view">
          ${PROJECTS.map(
            (p) => `<button type="button" class="folder-item" data-open="${p.id}">
              ${iconHTML(p.icon)}
              <span class="fi-text"><b>${esc(p.title)}</b>${p.tagline ? `<small>${esc(p.tagline)}</small>` : ""}</span>
            </button>`
          ).join("")}
        </div>
        <div class="statusbar"><span>${PROJECTS.length} object${PROJECTS.length === 1 ? "" : "s"}</span><span>${isTouch ? "Tap" : "Double-click"} a project to open it</span></div>
      </div>`,
  };

  APPS["contact"] = {
    id: "contact",
    title: "Contact Me",
    icon: "contact",
    width: 460,
    height: 330,
    render: () => `
      <div class="contact">
        <p>The best ways to reach me:</p>
        <ul class="contact-list">
          ${PROFILE.contacts
            .map(
              (c) => `<li>${iconHTML(c.icon)}
                <div><b>${esc(c.label)}</b><a href="${c.url}" ${c.url.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${esc(c.value)}</a></div>
                ${c.copy ? `<button type="button" class="xp-btn small" data-copy="${esc(c.value)}">Copy</button>` : ""}
              </li>`
            )
            .join("")}
        </ul>
      </div>`,
  };

  function addressBar(path) {
    return `<div class="addressbar"><span class="ab-label">Address</span><span class="ab-field">${iconHTML("folder", "ico-xs")}${esc(path)}</span></div>`;
  }

  // One window "app" per project, generated from projects.js
  PROJECTS.forEach((p) => {
    APPS[p.id] = {
      id: p.id,
      title: p.title,
      icon: p.icon,
      width: 820,
      height: 600,
      render: () => renderProject(p),
    };
  });

  function renderProject(p) {
    const links = (p.links || [])
      .map(
        (l) => `<li>
          <a href="${l.url}" target="_blank" rel="noopener" class="tp-link">${iconHTML(l.icon || "globe", "ico-sm")}<span>${esc(l.label)}</span></a>
          ${l.status ? `<span class="link-status" title="${esc(l.status)}">${esc(l.status)}</span>` : ""}
          ${l.description ? `<p class="tp-desc">${esc(l.description)}</p>` : ""}
        </li>`
      )
      .join("");

    const sections = (p.sections || [])
      .map(
        (s) => `<section class="proj-section">
          <h3>${esc(s.heading)}</h3>
          ${(s.paragraphs || []).map((t) => `<p>${esc(t)}</p>`).join("")}
          ${s.items ? `<ul>${s.items.map((i) => `<li>${i}</li>`).join("")}</ul>` : ""}
        </section>`
      )
      .join("");

    const gallery = p.gallery && p.gallery.length
      ? `<section class="proj-section"><h3>Gallery</h3><div class="gallery">${p.gallery
          .map(
            (g) => `<figure><a href="${esc(g.src)}" target="_blank" rel="noopener"><img src="${esc(g.src)}" alt="${esc(g.alt || g.caption || "")}" loading="lazy" /></a>${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ""}</figure>`
          )
          .join("")}</div></section>`
      : "";

    const built = p.builtWith && p.builtWith.length
      ? `<section class="proj-section"><h3>Built with</h3><div class="tags">${p.builtWith.map((b) => `<span class="tag">${esc(b)}</span>`).join("")}</div></section>`
      : "";

    return `
      <div class="explorer">
        ${addressBar(`C:\\Ethan\\My Projects\\${p.title}`)}
        <div class="explorer-body">
          <aside class="task-pane">
            ${links ? `<div class="tp-box"><div class="tp-head">Project Links</div><ul class="tp-list">${links}</ul></div>` : ""}
            <div class="tp-box"><div class="tp-head">Other Places</div><ul class="tp-list">
              <li><button type="button" class="tp-link" data-open="my-projects">${iconHTML("folder", "ico-sm")}<span>My Projects</span></button></li>
              <li><button type="button" class="tp-link" data-open="about-me">${iconHTML("user", "ico-sm")}<span>About Me</span></button></li>
            </ul></div>
          </aside>
          <article class="proj-content">
            ${p.banner ? `<img class="proj-banner" src="${esc(p.banner.src)}" alt="${esc(p.banner.alt || "")}" />` : ""}
            <header class="proj-header">
              ${iconHTML(p.icon, "ico-lg")}
              <div>
                <h2>${esc(p.title)}</h2>
                ${p.tagline ? `<p class="proj-tagline">${esc(p.tagline)}</p>` : ""}
              </div>
            </header>
            ${p.notice ? `<div class="proj-notice" role="note">
              <span class="pn-icon" aria-hidden="true">!</span>
              <div><b>${esc(p.notice.heading)}</b>${(p.notice.paragraphs || []).map((t) => `<p>${esc(t)}</p>`).join("")}</div>
            </div>` : ""}
            ${p.oneLiner ? `<p class="proj-oneliner">${esc(p.oneLiner)}</p>` : ""}
            ${sections}
            ${gallery}
            ${built}
          </article>
        </div>
      </div>`;
  }

  /* ───────────── Desktop icons ───────────── */
  const desktopApps = ["about-me", "my-projects", ...PROJECTS.filter((p) => p.desktop !== false).map((p) => p.id), "contact"];
  const iconsEl = document.getElementById("icons");

  iconsEl.innerHTML = desktopApps
    .map((id) => {
      const a = APPS[id];
      return `<button type="button" role="listitem" class="desk-icon" data-app="${id}">${iconHTML(a.icon)}<span class="label">${esc(a.title)}</span></button>`;
    })
    .join("");

  /* Icon positions: draggable for this visit; a refresh restores the default layout */
  const ICON_W = 86, ICON_H = 88, CELL_W = 90, CELL_H = 92, PAD = 8;
  let iconPos = {};

  function defaultSlot(index) {
    const rows = Math.max(1, Math.floor((iconsEl.clientHeight - PAD * 2) / CELL_H));
    return { x: PAD + Math.floor(index / rows) * CELL_W, y: PAD + (index % rows) * CELL_H };
  }
  function clampPos(p) {
    return {
      x: Math.min(Math.max(0, p.x), Math.max(0, iconsEl.clientWidth - ICON_W)),
      y: Math.min(Math.max(0, p.y), Math.max(0, iconsEl.clientHeight - ICON_H)),
    };
  }
  function layoutIcons() {
    iconsEl.querySelectorAll(".desk-icon").forEach((btn, i) => {
      const p = clampPos(iconPos[btn.dataset.app] || defaultSlot(i));
      btn.style.left = p.x + "px";
      btn.style.top = p.y + "px";
    });
  }
  function arrangeIcons() {
    iconPos = {};
    layoutIcons();
  }
  layoutIcons();
  window.addEventListener("resize", layoutIcons);

  let suppressClick = false;
  iconsEl.addEventListener("pointerdown", (e) => {
    const btn = e.target.closest(".desk-icon");
    if (!btn || e.button !== 0) return;
    selectIcon(btn);
    const sx = e.clientX, sy = e.clientY;
    const startX = btn.offsetLeft, startY = btn.offsetTop;
    let moved = false;
    const move = (ev) => {
      const dx = ev.clientX - sx, dy = ev.clientY - sy;
      if (!moved && Math.hypot(dx, dy) < 5) return;
      if (!moved) { moved = true; btn.classList.add("dragging"); document.body.classList.add("dragging"); }
      const p = clampPos({ x: startX + dx, y: startY + dy });
      btn.style.left = p.x + "px";
      btn.style.top = p.y + "px";
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      if (!moved) return;
      btn.classList.remove("dragging");
      document.body.classList.remove("dragging");
      iconPos[btn.dataset.app] = { x: btn.offsetLeft, y: btn.offsetTop };
      suppressClick = true;
      setTimeout(() => (suppressClick = false), 0);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  });

  iconsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".desk-icon");
    if (!btn || suppressClick) return;
    selectIcon(btn);
    if (isTouch) openApp(btn.dataset.app);
  });
  iconsEl.addEventListener("dblclick", (e) => {
    const btn = e.target.closest(".desk-icon");
    if (btn && !suppressClick) openApp(btn.dataset.app);
  });
  iconsEl.addEventListener("keydown", (e) => {
    const btn = e.target.closest(".desk-icon");
    if (btn && e.key === "Enter") {
      e.preventDefault();
      openApp(btn.dataset.app);
    }
  });

  function selectIcon(btn) {
    iconsEl.querySelectorAll(".desk-icon.selected").forEach((b) => b.classList.remove("selected"));
    if (btn) btn.classList.add("selected");
  }

  document.getElementById("desktop").addEventListener("pointerdown", (e) => {
    if (e.target.closest(".desk-icon, .window")) return;
    selectIcon(null);
  });

  /* ───────────── Window manager ───────────── */
  const windowsEl = document.getElementById("windows");
  const taskListEl = document.getElementById("task-list");
  const open = new Map(); // id -> { el, task, minimized, maximized, prev }
  let zTop = 10;
  let cascade = 0;

  function openApp(id) {
    const app = APPS[id];
    if (!app) return;
    closeStartMenu();
    if (open.has(id)) {
      const w = open.get(id);
      if (w.minimized) restore(id);
      focus(id);
      return;
    }

    const el = document.createElement("section");
    el.className = "window";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", app.title);
    el.dataset.id = id;
    el.innerHTML = `
      <div class="titlebar">
        ${iconHTML(app.icon, "ico-xs")}
        <span class="title">${esc(app.title)}</span>
        <div class="title-btns">
          <button type="button" class="tb-btn tb-min" data-act="min" aria-label="Minimize"></button>
          <button type="button" class="tb-btn tb-max" data-act="max" aria-label="Maximize"></button>
          <button type="button" class="tb-btn tb-close" data-act="close" aria-label="Close"></button>
        </div>
      </div>
      <div class="window-body">${app.render()}</div>
      ${["n", "e", "s", "w", "ne", "nw", "se", "sw"].map((d) => `<div class="rz rz-${d}" data-dir="${d}"></div>`).join("")}
    `;

    // Size & position (cascade)
    const vw = window.innerWidth;
    const vh = window.innerHeight - 30;
    const w = Math.min(app.width, vw - 40);
    const h = Math.min(app.height, vh - 40);
    const off = (cascade++ % 6) * 28;
    // Keep clear of the desktop icon column when there's room.
    const minLeft = vw - w >= 120 ? 110 : 10;
    const left = Math.max(minLeft, Math.min((vw - w) / 2 - 40 + off, vw - w - 10));
    const top = Math.max(10, Math.min((vh - h) / 2 - 60 + off, vh - h - 10));
    Object.assign(el.style, { width: w + "px", height: h + "px", left: left + "px", top: top + "px" });

    windowsEl.appendChild(el);

    const task = document.createElement("button");
    task.type = "button";
    task.className = "task";
    task.dataset.id = id;
    task.innerHTML = `${iconHTML(app.icon, "ico-xs")}<span>${esc(app.title)}</span>`;
    taskListEl.appendChild(task);

    const state = { el, task, minimized: false, maximized: false, prev: null };
    open.set(id, state);
    if (isSmall()) maximize(id);

    wireWindow(id, state);
    focus(id);
    requestAnimationFrame(() => el.classList.add("shown"));
    history.replaceState(null, "", "#" + id);
  }

  function wireWindow(id, s) {
    const { el, task } = s;
    el.addEventListener("pointerdown", () => focus(id), true);

    el.querySelector(".title-btns").addEventListener("click", (e) => {
      const act = e.target.closest("[data-act]")?.dataset.act;
      if (act === "min") minimize(id);
      if (act === "max") toggleMax(id);
      if (act === "close") close(id);
    });

    const bar = el.querySelector(".titlebar");
    bar.addEventListener("dblclick", (e) => {
      if (!e.target.closest(".tb-btn")) toggleMax(id);
    });
    bar.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.target.closest(".tb-btn") || s.maximized) return;
      startDrag(e, el, (dx, dy, start) => {
        const nx = Math.min(Math.max(start.left + dx, -start.width + 80), window.innerWidth - 80);
        const ny = Math.min(Math.max(start.top + dy, 0), window.innerHeight - 60);
        el.style.left = nx + "px";
        el.style.top = ny + "px";
      });
    });

    el.querySelectorAll(".rz").forEach((h) =>
      h.addEventListener("pointerdown", (e) => {
        if (s.maximized) return;
        e.stopPropagation();
        const dir = h.dataset.dir;
        const MINW = 300, MINH = 200;
        startDrag(e, el, (dx, dy, st) => {
          let { left, top, width, height } = st;
          if (dir.includes("e")) width = Math.max(MINW, st.width + dx);
          if (dir.includes("s")) height = Math.max(MINH, st.height + dy);
          if (dir.includes("w")) { width = Math.max(MINW, st.width - dx); left = st.left + st.width - width; }
          if (dir.includes("n")) { height = Math.max(MINH, st.height - dy); top = Math.max(0, st.top + st.height - height); }
          Object.assign(el.style, { left: left + "px", top: top + "px", width: width + "px", height: height + "px" });
        });
      })
    );

    task.addEventListener("click", (e) => {
      if (s.minimized) { restore(id); focus(id); }
      else if (el.classList.contains("active")) minimize(id);
      else focus(id);
    });
    task.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      e.stopPropagation();
      showMenu(e.clientX, e.clientY, [
        { label: "Restore", disabled: !s.minimized && !s.maximized, action: () => { if (s.minimized) restore(id); else toggleMax(id); focus(id); } },
        { label: "Minimize", disabled: s.minimized, action: () => minimize(id) },
        { label: "Maximize", disabled: s.maximized && !s.minimized, action: () => { if (s.minimized) restore(id); if (!s.maximized) maximize(id); focus(id); } },
        { sep: true },
        { label: "<b>Close</b>", action: () => close(id) },
      ], true);
    });
  }

  function startDrag(e, el, onMove) {
    e.preventDefault();
    const sx = e.clientX, sy = e.clientY;
    const start = { left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight };
    document.body.classList.add("dragging");
    const move = (ev) => onMove(ev.clientX - sx, ev.clientY - sy, start);
    const up = () => {
      document.body.classList.remove("dragging");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  }

  function focus(id) {
    const s = open.get(id);
    if (!s || s.minimized) return;
    open.forEach((o) => { o.el.classList.remove("active"); o.task.classList.remove("active"); });
    s.el.style.zIndex = ++zTop;
    s.el.classList.add("active");
    s.task.classList.add("active");
  }

  function focusTopmost() {
    let best = null, bz = -1;
    open.forEach((o, k) => {
      const z = +o.el.style.zIndex;
      if (!o.minimized && z > bz) { bz = z; best = k; }
    });
    if (best) focus(best);
    else open.forEach((o) => o.task.classList.remove("active"));
  }

  function minimize(id) {
    const s = open.get(id);
    s.minimized = true;
    s.el.classList.add("minimized");
    s.el.classList.remove("active");
    s.task.classList.remove("active");
    focusTopmost();
  }
  function restore(id) {
    const s = open.get(id);
    s.minimized = false;
    s.el.classList.remove("minimized");
  }
  function maximize(id) {
    const s = open.get(id);
    s.prev = { left: s.el.style.left, top: s.el.style.top, width: s.el.style.width, height: s.el.style.height };
    s.maximized = true;
    s.el.classList.add("maximized");
    s.el.querySelector(".tb-max").setAttribute("aria-label", "Restore");
  }
  function toggleMax(id) {
    const s = open.get(id);
    if (!s.maximized) return maximize(id);
    if (isSmall()) return; // stay full-screen on phones
    s.maximized = false;
    s.el.classList.remove("maximized");
    Object.assign(s.el.style, s.prev);
    s.el.querySelector(".tb-max").setAttribute("aria-label", "Maximize");
  }
  function close(id) {
    const s = open.get(id);
    if (!s) return;
    s.el.remove();
    s.task.remove();
    open.delete(id);
    focusTopmost();
    if (location.hash === "#" + id) history.replaceState(null, "", location.pathname + location.search);
  }

  // Links inside windows that open other windows; copy buttons
  windowsEl.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open]");
    // Folder items open on double-click (like Explorer); a single click just selects.
    // Touch taps and keyboard Enter/Space (e.detail === 0) still open right away.
    const isFolderItem = opener && opener.classList.contains("folder-item");
    if (opener && (!isFolderItem || isTouch || e.detail === 0)) openApp(opener.dataset.open);
    const copy = e.target.closest("[data-copy]");
    if (copy) copyText(copy.dataset.copy);
  });
  windowsEl.addEventListener("dblclick", (e) => {
    const item = e.target.closest(".folder-item");
    if (item) openApp(item.dataset.open);
  });

  /* ───────────── Start menu ───────────── */
  const startBtn = document.getElementById("start-button");
  const startMenu = document.getElementById("start-menu");
  document.getElementById("start-avatar").src = PROFILE.photo;
  document.getElementById("start-name").textContent = PROFILE.name;

  document.getElementById("start-left").innerHTML =
    startItem("about-me", "About Me", "Who I am") +
    `<li class="sm-sep"></li>` +
    PROJECTS.map((p) => startItem(p.id, p.title, p.tagline)).join("") +
    `<li class="sm-spacer"></li><li class="sm-sep"></li>` +
    startItem("my-projects", "All Projects", null, true);

  document.getElementById("start-right").innerHTML =
    PROFILE.contacts
      .map((c) => `<li><a class="sm-item" href="${c.url}" ${c.url.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${iconHTML(c.icon, "ico-sm")}<span><b>${esc(c.label)}</b></span></a></li>`)
      .join("") +
    `<li class="sm-sep"></li>` +
    `<li><button type="button" class="sm-item" data-open="contact">${iconHTML("contact", "ico-sm")}<span>Contact Me</span></button></li>`;

  function startItem(id, label, sub, bold) {
    const a = APPS[id];
    return `<li><button type="button" class="sm-item${bold ? " sm-all" : ""}" data-open="${id}">${iconHTML(a.icon, "ico-md")}<span><b>${esc(label)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</span></button></li>`;
  }

  function toggleStartMenu(force) {
    const show = force ?? startMenu.hidden;
    startMenu.hidden = !show;
    if (show) document.getElementById("balloon").hidden = true;
    startBtn.classList.toggle("pressed", show);
    startBtn.setAttribute("aria-expanded", String(show));
  }
  function closeStartMenu() { toggleStartMenu(false); }

  startBtn.addEventListener("click", (e) => { e.stopPropagation(); hideMenu(); toggleStartMenu(); });
  startMenu.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open]");
    if (opener) openApp(opener.dataset.open);
    const act = e.target.closest("[data-action]")?.dataset.action;
    if (act === "close-all") { [...open.keys()].forEach(close); closeStartMenu(); }
    if (act === "shutdown") shutdown();
    if (e.target.closest("a")) closeStartMenu();
  });
  document.addEventListener("pointerdown", (e) => {
    if (!startMenu.hidden && !e.target.closest("#start-menu, #start-button")) closeStartMenu();
    if (!menuEl.hidden && !e.target.closest("#context-menu")) hideMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeStartMenu(); hideMenu(); }
  });

  /* ───────────── Right-click menu (contact info) ───────────── */
  const menuEl = document.getElementById("context-menu");

  function showMenu(x, y, items, fromTaskbar) {
    menuEl.innerHTML = items
      .map((it) => {
        if (it.sep) return `<div class="cm-sep"></div>`;
        if (it.header) return `<div class="cm-header">${it.header}</div>`;
        const icon = it.icon ? iconHTML(it.icon, "ico-xs") : `<span class="ico ico-xs"></span>`;
        const inner = `${icon}<span class="cm-label">${it.label}</span>${it.hint ? `<span class="cm-hint">${it.hint}</span>` : ""}`;
        return it.href
          ? `<a class="cm-item" role="menuitem" href="${it.href}" ${it.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${inner}</a>`
          : `<button type="button" class="cm-item" role="menuitem" ${it.disabled ? "disabled" : ""}>${inner}</button>`;
      })
      .join("");
    const actionable = items.filter((it) => !it.sep && !it.header);
    menuEl.querySelectorAll(".cm-item").forEach((node, i) => {
      node.addEventListener("click", () => {
        hideMenu();
        actionable[i].action && actionable[i].action();
      });
    });
    menuEl.hidden = false;
    const r = menuEl.getBoundingClientRect();
    const mx = Math.min(x, window.innerWidth - r.width - 4);
    const my = fromTaskbar ? y - r.height : Math.min(y, window.innerHeight - r.height - 34);
    menuEl.style.left = Math.max(4, mx) + "px";
    menuEl.style.top = Math.max(4, my) + "px";
  }
  function hideMenu() { menuEl.hidden = true; }

  function contactMenuItems() {
    const items = [{ header: `${esc(PROFILE.name)} · Contact` }];
    PROFILE.contacts.forEach((c) => {
      items.push({ label: `<b>${esc(c.label)}</b><small>${esc(c.value)}</small>`, icon: c.icon, href: c.url });
    });
    items.push({ sep: true });
    PROFILE.contacts.filter((c) => c.copy).forEach((c) => {
      items.push({ label: `Copy ${esc(c.label.toLowerCase())}`, action: () => copyText(c.value) });
    });
    items.push({ sep: true });
    items.push({ label: "About Me", icon: "user", action: () => openApp("about-me") });
    items.push({ label: "Arrange icons", action: arrangeIcons });
    items.push({ label: "Close all windows", action: () => [...open.keys()].forEach(close) });
    return items;
  }

  document.addEventListener("contextmenu", (e) => {
    // Let people use the normal menu on links/text fields inside windows.
    if (e.target.closest(".window-body a, input, textarea")) return;
    e.preventDefault();
    closeStartMenu();
    showMenu(e.clientX, e.clientY, contactMenuItems());
  });

  // Long-press = right-click on touch screens
  let lpTimer;
  document.getElementById("desktop").addEventListener("touchstart", (e) => {
    if (e.target.closest(".window")) return;
    const t = e.touches[0];
    lpTimer = setTimeout(() => showMenu(t.clientX, t.clientY, contactMenuItems()), 550);
  }, { passive: true });
  ["touchend", "touchmove", "touchcancel"].forEach((ev) =>
    document.getElementById("desktop").addEventListener(ev, () => clearTimeout(lpTimer), { passive: true })
  );

  /* ───────────── Misc: clock, toast, balloon, shutdown ───────────── */
  const clockEl = document.getElementById("clock");
  const tick = () => {
    clockEl.textContent = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  };
  tick();
  setInterval(tick, 15000);

  const toastEl = document.getElementById("toast");
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toastEl.hidden = true), 2200);
  }
  function copyText(text) {
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
      .then(() => toast(`Copied ${text}`))
      .catch(() => toast(text));
  }

  const balloon = document.getElementById("balloon");
  const showBalloon = () => { balloon.hidden = false; };
  balloon.querySelector(".balloon-close").addEventListener("click", () => (balloon.hidden = true));
  document.getElementById("tray-hint").addEventListener("click", showBalloon);
  if (isTouch) balloon.querySelector("p").textContent = "Tap an icon to open it. Long-press the desktop for my contact info.";
  setTimeout(showBalloon, 900);
  setTimeout(() => (balloon.hidden = true), 10000);

  const shutdownEl = document.getElementById("shutdown");
  function shutdown() {
    closeStartMenu();
    [...open.keys()].forEach(close);
    shutdownEl.hidden = false;
  }
  document.getElementById("power-on").addEventListener("click", () => {
    shutdownEl.hidden = true;
    openApp("about-me");
  });

  /* ───────────── Boot ───────────── */
  window.addEventListener("resize", () => {
    if (isSmall()) open.forEach((s, id) => { if (!s.maximized) maximize(id); });
  });
  window.addEventListener("hashchange", () => {
    const id = location.hash.slice(1);
    if (APPS[id]) openApp(id);
  });

  const initial = location.hash.slice(1);
  openApp(APPS[initial] ? initial : "about-me");
})();
