(() => {
  "use strict";

  const app = document.querySelector("#app");
  const icons = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    message: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
    user: '<path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.7 6.8-4.4m-6.8 9 6.8 4.1"/>',
    whatsapp: '<path d="M20.5 11.8a8.3 8.3 0 0 1-12.3 7.3L3 20l.9-5a8.3 8.3 0 1 1 16.6-3.2Z"/><path d="M8.2 8.1c.3-.6.7-.6 1-.6h.4c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .7.5.9 1.3 1.7 2.2 2.2.3.2.5.1.7-.1l.8-.9c.2-.2.4-.3.7-.2l1.6.8c.3.1.4.3.4.5 0 .3-.2 1.1-.7 1.5-.5.5-1.2.7-2 .6-1.1-.2-2.5-.8-3.9-2.1-1.1-1-2-2.3-2.3-3.5-.2-1 .1-1.8.6-2.3Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    moon: '<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13z"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    code: '<path d="m8 17-5-5 5-5m8 10 5-5-5-5m-2-12-4 20"/>',
    zap: '<path d="m13 2-3 9h7L9 22l2-9H5z"/>',
    layers: '<path d="m12 2 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5m-18 5 9 5 9-5"/>',
    workflow: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6h4a2 2 0 0 1 2 2v6m-6 2H8a2 2 0 0 1-2-2v-4"/>',
    cloud: '<path d="M20 16.2A4.5 4.5 0 0 0 18 7.5h-1.3A7 7 0 1 0 5 17h13"/>',
    "git-branch": '<circle cx="6" cy="3" r="2"/><circle cx="6" cy="21" r="2"/><circle cx="18" cy="18" r="2"/><path d="M6 5v14m0-7a8 8 0 0 0 8 8h2m-2-16h2a2 2 0 0 1 2 2v10"/>',
    wind: '<path d="M3 8h12a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M4 16h6a3 3 0 1 1-3 3"/>',
    boxes: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m12 12 8-4.5M12 12 4 7.5M12 12v9"/>',
    "folder-code": '<path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m10 11-2 2 2 2m4-4 2 2-2 2"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6m-11 5 2 2 4-4"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m4-5 5 5 5-5m-5 5V3"/>',
    external: '<path d="M15 3h6v6m-11 5L21 3"/><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/>',
    bookmark: '<path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18l-6-4-6 4z"/>',
    arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m18 6-12 12M6 6l12 12"/>',
    plus: '<path d="M12 5v14m-7-7h14"/>',
    minus: '<path d="M5 12h14"/>',
    max: '<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3"/>',
    top: '<path d="m18 15-6-6-6 6"/><path d="M12 9v12M5 3h14"/>',
    sparkles: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2zM19 14l1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2z"/>'
  };
  const icon = (name, size = 20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name] || icons["folder-code"]}</svg>`;
  const platformMarks = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1" class="platform-mark-flash"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.36 4.26 5.43zM5.36 7.43c-1.14 0-2.06-.92-2.06-2.06s.92-2.06 2.06-2.06 2.06.92 2.06 2.06-.92 2.06-2.06 2.06m1.78 13.02H3.58V9h3.56zM22.22 0H1.77C.8 0 0 .8 0 1.78v20.44C0 23.2.8 24 1.77 24h20.45c.98 0 1.78-.8 1.78-1.78V1.78C24 .8 23.2 0 22.22 0"/></svg>'
  };
  let brandLogoCount = 0;
  const brandLogo = () => {
    const gradientId = `brand-data-gradient-${++brandLogoCount}`;
    return `<svg class="brand-symbol" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="${gradientId}" x1="5" y1="5" x2="34" y2="35" gradientUnits="userSpaceOnUse"><stop stop-color="#57a6ff"/><stop offset="1" stop-color="#9a68f0"/></linearGradient></defs><g fill="none" stroke="url(#${gradientId})" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9c0-2.5 5.1-4.5 11.5-4.5S28 6.5 28 9v20c0 2.5-5.1 4.5-11.5 4.5S5 31.5 5 29V9Z"/><ellipse cx="16.5" cy="9" rx="11.5" ry="4.5"/><path d="M5 17c0 2.5 5.1 4.5 11.5 4.5S28 19.5 28 17M5 25c0 2.5 5.1 4.5 11.5 4.5S28 27.5 28 25M28 12h4l3 3m-7 11h4l3-3"/><circle cx="35" cy="16" r="2"/><circle cx="35" cy="22" r="2"/><path d="m14 11-2 2 2 2m5-4 2 2-2 2"/></g></svg>`;
  };
  const profilePhotoUrl = "https://media.licdn.com/dms/image/v2/D4D03AQFS-2KqVXVuSw/profile-displayphoto-scale_400_400/B4DaHemzCmKoAg-/0/1794736077510?e=1799280000&v=beta&t=q9Xq4zVZjF-qcb1rujZuYaM2_EweztI3moWlEbsp5J0";
  const founderPhoto = (className) => `<img class="${className}" src="${profilePhotoUrl}" alt="Ashish Zope, Senior Data Engineer at Bajaj Finserv" width="400" height="400" loading="lazy" decoding="async">`;
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const stored = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
  };
  const storedArray = (key) => {
    const value = stored(key, []);
    return Array.isArray(value) ? value : [];
  };
  const storedRecord = (key) => {
    const value = stored(key, {});
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  };
  const siteConfig = window.DDE_SITE_CONFIG || {};
  const socialHref = (name) => esc(siteConfig.socialLinks?.[name] || "");
  const whatsappHref = (message = siteConfig.whatsappMessage) => {
    const phone = String(siteConfig.whatsappPhone || "").replace(/\D/g, "");
    if (!phone) return "";
    return `https://wa.me/${phone}?text=${encodeURIComponent(String(message || ""))}`;
  };
  const recentlyAddedWindowMs = () => {
    const days = Number(siteConfig.recentlyAddedDays);
    return (Number.isFinite(days) && days > 0 ? days : 30) * 24 * 60 * 60 * 1000;
  };
  const availableTechnologies = () => manifest.technologies.filter((technology) => Array.isArray(technology.documents) && technology.documents.length > 0);
  const socialPopupSessionKey = "dde-social-popup-dismissed";
  const readingProgressKey = "dde-reading-progress";
  const recentlyViewedAtKey = "dde-recent-viewed-at";
  let socialPopupOpen = (() => {
    try { return sessionStorage.getItem(socialPopupSessionKey) !== "true"; } catch { return true; }
  })();
  let socialPopupDeadline = 0;
  let socialPopupTimer = 0;
  let socialPopupExitTimer = 0;
  let socialPopupClosing = false;
  let socialPopupManuallyOpened = false;
  let manifest = { technologies: [] };
  let searchOpen = false;
  let mobileOpen = false;
  let lastRouteHash = location.hash || "#/home";
  let lastAnalyticsRoute = "";
  let previousAppHash = "";
  let pdfViewerController = null;
  let pdfViewerRequest = 0;
  let toastTimer;

  const allDocuments = () => manifest.technologies.flatMap((technology) => technology.documents.map((document) => ({ ...document, technology: technology.name, technologyId: technology.id })));
  const documentCount = () => allDocuments().length;
  const technologyById = (id) => manifest.technologies.find((technology) => technology.id === id);
  const documentById = (id) => allDocuments().find((document) => document.id === id);
  const route = () => {
    const raw = location.hash.replace(/^#\/?/, "");
    const [path, query = ""] = raw.split("?");
    return { parts: path.split("/").filter(Boolean).map(decodeURIComponent), params: new URLSearchParams(query) };
  };
  const href = (path) => `#/${path}`;
  const fileUrl = (document) => new URL(document.path, location.href).href;
  const formatSize = (size) => {
    if (!Number.isFinite(size) || size <= 0) return "PDF document";
    const units = ["B", "KB", "MB", "GB"];
    let value = size;
    let unit = 0;
    while (value >= 1024 && unit < units.length - 1) { value /= 1024; unit++; }
    return `${value < 10 && unit > 0 ? value.toFixed(1) : Math.round(value)} ${units[unit]}`;
  };
  const formatDate = (date) => {
    if (!date) return "Date unavailable";
    const parsed = new Date(date);
    return Number.isNaN(parsed.getTime()) ? "Date unavailable" : new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" }).format(parsed);
  };
  const sortedLatest = () => allDocuments().sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0));
  const technologyArtwork = {
    airflow: { alt: "workflow DAG with connected data pipeline tasks", file: "airflow.webp" },
    aws: { alt: "cloud infrastructure and connected data services", file: "aws.webp" },
    "azure-data-factory": { alt: "ETL pipeline moving data through transformation stages", file: "azure-data-factory.webp" },
    "data-engineering": { alt: "layered modern data platform architecture", file: "data-engineering.webp" },
    databricks: { alt: "lakehouse data layers with distributed Spark processing", file: "databricks.webp" },
    gcp: { alt: "cloud data architecture connecting storage and compute services", file: "gcp.webp" },
    git: { alt: "version control graph showing parallel branches and merges", file: "git.webp" },
    postgresql: { alt: "relational database connected to structured tables", file: "postgresql.webp" },
    pyspark: { alt: "distributed Spark cluster processing data in parallel", file: "pyspark.webp" },
    python: { alt: "automated data workflow with connected processing steps", file: "python.webp" },
    sql: { alt: "database query interface connected to relational tables", file: "sql.webp" }
  };
  const artworkImage = (technologyId, label, className) => {
    const artwork = technologyArtwork[technologyId] || technologyArtwork["data-engineering"];
    return `<img class="${className}" data-artwork-image src="./images/technology/${artwork.file}" alt="${esc(label)}: ${esc(artwork.alt)}" width="960" height="540" loading="lazy" decoding="async">`;
  };
  const toast = (message) => {
    let element = document.querySelector(".toast");
    if (!element) {
      element = document.createElement("div");
      element.className = "toast";
      element.setAttribute("role", "status");
      document.body.append(element);
    }
    element.textContent = message;
    element.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => element.classList.remove("is-visible"), 2400);
  };
  const copyText = async (value) => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    if (!copied) throw new Error("The browser could not copy the resource link.");
  };
  const shareDocument = async (id) => {
    const document = documentById(id);
    if (!document) {
      console.error("Could not share a resource that is not in the current manifest:", id);
      toast("This resource is no longer available to share.");
      return;
    }
    const url = new URL(href(`document/${encodeURIComponent(id)}`), location.href).href;
    try {
      if (navigator.share) {
        try {
          await navigator.share({ title: document.title, text: `Study this ${document.technology} resource on Decode Data Engineer.`, url });
          return;
        } catch (error) {
          if (error.name === "AbortError") return;
        }
      }
      await copyText(url);
      toast("Resource link copied");
    } catch (error) {
      console.error("Could not share or copy the resource link:", error);
      toast("Could not share this link. Please try again.");
    }
  };
  function closeSocialPopup() {
    if (!socialPopupOpen || socialPopupClosing) return;
    socialPopupOpen = false;
    socialPopupManuallyOpened = false;
    socialPopupDeadline = 0;
    window.clearInterval(socialPopupTimer);
    socialPopupTimer = 0;
    try { sessionStorage.setItem(socialPopupSessionKey, "true"); } catch (error) { console.error("Could not save the social popup dismissal for this session:", error); }
    const backdrop = app.querySelector("[data-social-popup-backdrop]");
    if (backdrop) {
      socialPopupClosing = true;
      backdrop.classList.add("is-closing");
      socialPopupExitTimer = window.setTimeout(() => {
        socialPopupClosing = false;
        socialPopupExitTimer = 0;
        if (socialPopupOpen) return;
        render();
        app.querySelector("[data-social-popup-open]")?.focus({ preventScroll: true });
      }, 180);
      return;
    }
    render();
    app.querySelector("[data-social-popup-open]")?.focus({ preventScroll: true });
  }
  function updateSocialPopupCountdown() {
    const remaining = Math.max(0, Math.ceil((socialPopupDeadline - Date.now()) / 1000));
    const countdown = app.querySelector("[data-social-popup-countdown]");
    if (countdown) countdown.textContent = `This popup closes automatically in ${remaining} second${remaining === 1 ? "" : "s"}.`;
    const count = app.querySelector("[data-social-popup-seconds]");
    if (count) count.textContent = String(remaining);
    if (remaining === 0) closeSocialPopup();
  }
  function startSocialPopupCountdown() {
    if (!socialPopupOpen || socialPopupTimer) return;
    socialPopupDeadline = socialPopupDeadline || Date.now() + 5000;
    updateSocialPopupCountdown();
    if (socialPopupOpen) socialPopupTimer = window.setInterval(updateSocialPopupCountdown, 1000);
  }
  const technologyCard = (technology, index) => {
    const recentlyUpdated = technology.documents.some((document) => {
      const updatedAt = new Date(document.updatedAt || "").getTime();
      return Number.isFinite(updatedAt) && updatedAt <= Date.now() && updatedAt >= Date.now() - recentlyAddedWindowMs();
    });
    const previewId = `folder-preview-${technology.id}`;
    return `
    <article class="technology-card" data-folder-card style="--card-index:${index}">
      <a class="card-main" href="${href(`technology/${encodeURIComponent(technology.id)}`)}">
        <span class="technology-card-art">${artworkImage(technology.id, `${technology.name} learning illustration`, "technology-card-image")}</span>
        <span class="technology-card-body">
          <span class="technology-card-title">${esc(technology.name)}${recentlyUpdated ? '<small class="technology-new-badge">Recently added</small>' : ""}</span>
          <span class="technology-card-description">${esc(technology.description)}</span>
          <span class="card-meta"><span class="card-meta-copy"><span>${technology.documents.length} ${technology.documents.length === 1 ? "resource" : "resources"}</span><small>Explore resources</small></span><span class="card-arrow">${icon("arrow", 18)}</span></span>
        </span>
      </a>
      <button class="technology-preview-toggle" type="button" aria-label="Preview ${esc(technology.name)} study materials" aria-expanded="false" aria-controls="${previewId}" data-folder-preview-toggle>${icon("eye", 17)}</button>
      <div class="technology-preview" id="${previewId}" role="region" aria-label="${esc(technology.name)} document preview">
        <div class="technology-preview-heading"><span class="technology-preview-icon">${icon(technology.icon, 16)}</span><strong>${esc(technology.name)} study materials</strong></div>
        <p>${technology.documents.length} ${technology.documents.length === 1 ? "document" : "documents"} · ${esc(technology.description)}</p>
        <ul>${technology.documents.map((document) => `<li>${esc(document.filename || document.title)}</li>`).join("")}</ul>
      </div>
    </article>`;
  };
  const docCard = (document, options = {}) => {
    const favorites = storedArray("dde-favorites");
    const favorite = favorites.includes(document.id);
    const progress = storedRecord(readingProgressKey)[document.id];
    const viewedAt = Number(storedRecord(recentlyViewedAtKey)[document.id]);
    const lastOpened = Number.isFinite(viewedAt) && viewedAt > 0 ? formatDate(new Date(viewedAt).toISOString()) : "";
    const currentPage = Number(progress?.page) || 0;
    const pageCount = Number(progress?.total) || 0;
    const continueReading = options.continueReading && currentPage > 1 && currentPage <= pageCount;
    const updatedAt = new Date(document.updatedAt || "").getTime();
    const isNew = Number.isFinite(updatedAt) && updatedAt <= Date.now() && updatedAt >= Date.now() - recentlyAddedWindowMs();
    const featured = Array.isArray(siteConfig.featuredDocumentIds) && siteConfig.featuredDocumentIds.includes(document.id);
    return `<article class="document-card">
      <span class="pdf-thumbnail">${artworkImage(document.technologyId, `${document.title} learning resource`, "pdf-thumbnail-image")}<small>PDF</small></span>
      <div class="document-info">
        <a class="document-title" href="${href(`document/${encodeURIComponent(document.id)}`)}">${esc(document.title)}</a>
        ${options.showTechnology ? `<a class="document-tech" href="${href(`technology/${encodeURIComponent(document.technologyId)}`)}">${esc(document.technology)}</a>` : ""}
        ${isNew ? '<span class="resource-new-badge">Recently added</span>' : ""}
        ${featured ? '<span class="resource-featured-badge">Featured</span>' : ""}
        <div class="document-meta"><span>${esc(formatSize(document.size))}</span><span class="meta-dot"></span><span>Updated ${esc(formatDate(document.updatedAt))}</span></div>
        ${options.showRecentInfo ? `<div class="document-reading-meta">${lastOpened ? `Last opened ${esc(lastOpened)}` : "Recently viewed"}${currentPage > 1 && pageCount ? ` <span class="meta-dot"></span> Page ${currentPage} of ${pageCount}` : ""}</div>` : ""}
        ${options.showTags && document.tags?.length ? `<div class="document-tags">${document.tags.slice(0, 3).map((tag) => `<span>${esc(tag)}</span>`).join("")}</div>` : ""}
      </div>
      <div class="document-actions">
        <button class="icon-button favorite-button ${favorite ? "is-favorite" : ""}" type="button" aria-label="${favorite ? "Remove bookmark" : "Save bookmark"}" aria-pressed="${favorite}" data-favorite="${esc(document.id)}">${icon("bookmark", 18)}</button>
        <button class="icon-button share-button" type="button" aria-label="Share ${esc(document.title)}" data-share-document="${esc(document.id)}">${icon("share", 18)}</button>
        <a class="icon-button download-button" href="${esc(fileUrl(document))}" download="${esc(document.filename)}" aria-label="Download ${esc(document.title)}" data-download="${esc(document.id)}">${icon("download", 18)}</a>
        <a class="button button-small button-primary" href="${href(`document/${encodeURIComponent(document.id)}`)}">${continueReading ? "Continue reading" : "View"}<span class="desktop-only">${continueReading ? "" : " PDF"}</span></a>
      </div>
    </article>`;
  };
  const breadcrumb = (items) => `<nav class="breadcrumbs" aria-label="Breadcrumb">${items.map((item, index) => `${index ? `<span class="crumb-separator">${icon("chevron", 14)}</span>` : ""}${item.href ? `<a href="${item.href}">${esc(item.label)}</a>` : `<span aria-current="page">${esc(item.label)}</span>`}`).join("")}</nav>`;
  const sectionHeading = (eyebrow, title, description = "", link = "") => `<div class="section-heading"><div><span class="eyebrow">${esc(eyebrow)}</span><h2>${esc(title)}</h2>${description ? `<p>${esc(description)}</p>` : ""}</div>${link ? `<a class="text-link" href="${link.href}">${esc(link.label)} ${icon("arrow", 17)}</a>` : ""}</div>`;
  const emptyState = (title, text, action = "") => `<div class="empty-state"><span class="empty-icon">${icon("file", 28)}</span><h3>${esc(title)}</h3><p>${esc(text)}</p>${action}</div>`;
  const technologyStripItems = [
    { label: "Data Engineering", technologyId: "data-engineering", query: "data engineering" },
    { label: "SQL", technologyId: "sql", query: "sql" },
    { label: "PostgreSQL", technologyId: "postgresql", query: "postgresql" },
    { label: "Python", technologyId: "python", query: "python" },
    { label: "PySpark", technologyId: "pyspark", query: "pyspark" },
    { label: "Apache Spark", targetTechnologyId: "pyspark" },
    { label: "Databricks", technologyId: "databricks", query: "databricks" },
    { label: "Delta Lake", targetTechnologyId: "databricks" },
    { label: "Azure Data Factory", technologyId: "azure-data-factory", query: "azure data factory" },
    { label: "GCP", technologyId: "gcp", query: "gcp" },
    { label: "AWS", technologyId: "aws", query: "aws" },
    { label: "Apache Airflow", technologyId: "airflow", query: "airflow" },
    { label: "ETL / ELT", targetTechnologyId: "data-engineering" },
    { label: "Data Architecture", query: "architecture" },
    { label: "System Design", targetPage: "interview" },
    { label: "Data Engineering Interview Questions", page: "interview" },
    { label: "Real-Time Scenarios", targetPage: "interview" },
    { label: "Roadmaps", page: "roadmaps" }
  ];
  function technologyStrip(page, parts, params) {
    const visibleItems = technologyStripItems.filter((item) => {
      const target = technologyById(item.technologyId || item.targetTechnologyId);
      return !target || target.documents.length > 0;
    });
    const renderItem = (item, duplicate) => {
      const technology = item.technologyId ? technologyById(item.technologyId) : null;
      const targetTechnology = item.targetTechnologyId ? technologyById(item.targetTechnologyId) : technology;
      const target = item.page || item.targetPage
        ? href(item.page || item.targetPage)
        : targetTechnology
          ? href(`technology/${encodeURIComponent(targetTechnology.id)}`)
          : href(`search?q=${encodeURIComponent(item.query)}`);
      const active = item.page === page
        || Boolean(technology && page === "technology" && parts[1] === technology.id)
        || Boolean(item.query && page === "search" && normalizedSearchTerms(params.get("q") || "").join(" ") === normalizedSearchTerms(item.query).join(" "));
      return `<a class="technology-strip-item ${active ? "active" : ""}" href="${target}" ${active ? 'aria-current="page"' : ""} ${duplicate ? 'tabindex="-1"' : ""}>${esc(item.label)}</a>`;
    };
    const renderGroup = (duplicate) => `<div class="technology-strip-group"${duplicate ? ' aria-hidden="true"' : ""}>${visibleItems.map((item) => renderItem(item, duplicate)).join("")}</div>`;
    return `<nav class="technology-strip" aria-label="Technology shortcuts"><div class="technology-strip-viewport"><div class="technology-strip-track">${renderGroup(false)}${renderGroup(true)}</div></div></nav>`;
  }
  const normalizedSearchTerms = (query) => query.toLowerCase().trim().split(/[^a-z0-9]+/).filter(Boolean);
  const searchResults = (query) => {
    const terms = normalizedSearchTerms(query);
    if (!terms.length) return [];
    return allDocuments().map((document, index) => {
      const text = `${document.title} ${document.technology} ${document.tags.join(" ")}`.toLowerCase();
      return { document, index, text };
    }).filter(({ text }) => terms.every((term) => text.includes(term)))
      .sort((left, right) => {
        const phrase = terms.join(" ");
        const leftRank = left.text.includes(phrase) ? 0 : 1;
        const rightRank = right.text.includes(phrase) ? 0 : 1;
        return leftRank - rightRank || left.index - right.index;
      }).map(({ document }) => document);
  };
  const searchTechnologyResults = (query) => {
    const terms = normalizedSearchTerms(query);
    if (!terms.length) return [];
    return availableTechnologies().filter((technology) => {
      const text = `${technology.name} ${technology.description} ${technology.id}`.toLowerCase();
      return terms.every((term) => text.includes(term));
    });
  };

  function header(active) {
    const technologies = availableTechnologies();
    const technologyLinks = technologies.slice(0, 7).map((tech) => `<a href="${href(`technology/${encodeURIComponent(tech.id)}`)}">${esc(tech.name)}<span>${tech.documents.length}</span></a>`).join("");
    const currentTechnology = route().parts[1];
    const links = [
      ["Home", "home", "home"],
      ["Technologies", "technologies", "grid"],
      ["Interview prep", "interview", "message"],
      ["Latest", "latest", "clock"],
      ["Roadmaps", "roadmaps", "workflow"],
      ["About", "about", "user"]
    ];
    return `<header class="site-header">
      <div class="header-inner">
        <a class="brand" href="${href("home")}" aria-label="Decode Data Engineer home">
          <span class="brand-mark">${brandLogo()}</span>
          <span class="brand-copy"><strong>Decode</strong><small>DATA ENGINEER</small></span>
        </a>
        <nav class="desktop-nav" aria-label="Main navigation">
          ${links.map(([label, page, navIcon]) => `<a class="nav-link ${active === page ? "active" : ""}" href="${href(page)}">${esc(label)}</a>`).join("")}
          <div class="nav-dropdown"><a class="nav-link nav-dropdown-trigger ${active === "technology" ? "active" : ""}" href="${href("technologies")}">Explore ${icon("chevron", 14)}</a><div class="dropdown-menu">${technologyLinks || `<span class="dropdown-empty">Resources will appear here</span>`}<a class="dropdown-all" href="${href("technologies")}">All technologies ${icon("arrow", 15)}</a></div></div>
        </nav>
        <div class="header-actions">
          <a class="icon-button saved-trigger ${active === "saved" ? "active" : ""}" href="${href("saved")}" aria-label="Saved resources">${icon("bookmark", 18)}</a>
          <button class="icon-button search-trigger" type="button" aria-label="Search resources" data-action="search">${icon("search", 19)}</button>
          <button class="icon-button theme-toggle" type="button" aria-label="Switch color theme" data-action="theme">${icon(document.documentElement.dataset.theme === "dark" ? "sun" : "moon", 18)}</button>
          <button class="icon-button mobile-menu-trigger" type="button" aria-label="${mobileOpen ? "Close menu" : "Open menu"}" aria-expanded="${mobileOpen}" data-action="menu">${icon(mobileOpen ? "close" : "menu", 21)}</button>
        </div>
      </div>
      ${mobileOpen ? `<div class="mobile-menu"><button class="mobile-search" type="button" data-action="search">${icon("search", 18)}<span>Search notes and resources</span>${icon("chevron", 17)}</button><a class="${active === "home" ? "active" : ""}" href="${href("home")}">Home</a><a class="${active === "technologies" || active === "technology" ? "active" : ""}" href="${href("technologies")}">Explore technologies</a><details ${active === "technology" ? "open" : ""}><summary>Technology library <span>${icon("plus", 16)}</span></summary>${technologies.map((tech) => `<a class="mobile-sub-link ${currentTechnology === tech.id ? "active" : ""}" href="${href(`technology/${encodeURIComponent(tech.id)}`)}">${esc(tech.name)} <span>${tech.documents.length}</span></a>`).join("")}</details><a class="${active === "interview" ? "active" : ""}" href="${href("interview")}">Interview preparation</a><a class="${active === "latest" ? "active" : ""}" href="${href("latest")}">Latest resources</a><a class="${active === "saved" ? "active" : ""}" href="${href("saved")}">Saved resources</a><a class="${active === "roadmaps" ? "active" : ""}" href="${href("roadmaps")}">Roadmaps</a><a class="${active === "about" ? "active" : ""}" href="${href("about")}">About</a><button class="mobile-theme" type="button" data-action="theme">${icon(document.documentElement.dataset.theme === "dark" ? "sun" : "moon", 17)}Appearance: ${document.documentElement.dataset.theme === "dark" ? "Dark" : "Light"}</button></div>` : ""}
    </header>`;
  }

  function savedPage() {
    const documents = storedArray("dde-favorites").map(documentById).filter(Boolean);
    return `<main id="main-content" class="page-main content-wrap">${breadcrumb([{ label: "Home", href: href("home") }, { label: "Saved resources" }])}<div class="page-intro compact"><span class="eyebrow">YOUR PERSONAL LIBRARY</span><h1>Saved resources</h1><p>Bookmarks are stored on this device so you can return to them anytime.</p></div>${documents.length ? `<div class="document-list">${documents.map((doc) => docCard(doc, { showTechnology: true })).join("")}</div>` : emptyState("No saved resources yet", "Use the bookmark button on any resource to save it here.")}</main>`;
  }

  function footer() {
    return `<footer class="site-footer"><div class="footer-top"><a class="brand footer-brand" href="${href("home")}"><span class="brand-mark">${brandLogo()}</span><span class="brand-copy"><strong>Decode</strong><small>DATA ENGINEER</small></span></a><p>Learn. Build. Decode Data.<br><span>Practical resources for your data journey.</span></p><div class="social-links"><a href="${socialHref("portal")}" target="_blank" rel="noopener noreferrer" aria-label="Decode Data Engineer portal">${icon("external", 18)}</a><a href="${socialHref("linkedin")}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.36 4.26 5.43zM5.36 7.43c-1.14 0-2.06-.92-2.06-2.06s.92-2.06 2.06-2.06 2.06.92 2.06 2.06-.92 2.06-2.06 2.06m1.78 13.02H3.58V9h3.56z"/></svg></a><a href="${socialHref("instagram")}" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2m0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4zm4.5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6m5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5"/></svg></a><a href="${esc(whatsappHref())}" target="_blank" rel="noopener noreferrer" aria-label="Connect on WhatsApp">${icon("whatsapp", 18)}</a></div></div><div class="footer-bottom"><span>© 2026 Decode Data Engineer. All Rights Reserved.</span><a href="${href("about")}">Feedback & contact</a></div></footer>`;
  }

  function bottomNav(active) {
    const items = [
      { label: "Home", page: "home", icon: "home" },
      { label: "Explore", page: "technologies", icon: "grid" },
      { label: "Search", page: "search", icon: "search", action: "search" },
      { label: "Saved", page: "saved", icon: "bookmark" },
      { label: "About", page: "about", icon: "user" }
    ];
    return `<nav class="bottom-nav" aria-label="Mobile navigation">${items.map((item) => item.action
      ? `<button class="bottom-nav-item ${active === item.page ? "active" : ""}" type="button" aria-label="Search resources" data-action="${item.action}">${icon(item.icon, 19)}<span>${item.label}</span></button>`
      : `<a class="bottom-nav-item ${active === item.page ? "active" : ""}" href="${href(item.page)}" ${active === item.page ? 'aria-current="page"' : ""}>${icon(item.icon, 19)}<span>${item.label}</span></a>`).join("")}</nav>`;
  }

  function socialPopup(showPopup) {
    const instagram = `<a class="floating-social-link instagram-floating" href="${socialHref("instagram")}" target="_blank" rel="noopener noreferrer" aria-label="Instagram — Follow Me">${platformMarks.instagram}</a>`;
    const linkedin = `<a class="floating-social-link linkedin-floating" href="${socialHref("linkedin")}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn — Connect With Me">${platformMarks.linkedin}</a>`;
    const whatsapp = `<a class="floating-social-link whatsapp-floating" href="${esc(whatsappHref())}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp — Chat With Me">${icon("whatsapp", 24)}</a>`;
    if (!showPopup) return `<div class="social-actions" role="group" aria-label="Social media and WhatsApp links">${instagram}${linkedin}${whatsapp}</div>`;
    return `<div class="social-popup-backdrop" data-social-popup-backdrop>
      <section class="social-popup" role="dialog" aria-modal="true" aria-labelledby="social-popup-title" aria-describedby="social-popup-description">
        <button class="social-popup-close" type="button" aria-label="Close connect popup" data-social-popup-close>${icon("close", 19)}</button>
        <div class="social-popup-heading">
          <span class="social-popup-brand">DECODE DATA ENGINEER <span>·</span> ASHISH ZOPE</span>
          <h2 id="social-popup-title">Stay connected</h2>
          <p id="social-popup-description">Follow my Data Engineering journey and learning resources.</p>
          <p class="social-popup-countdown" role="status" aria-live="polite" data-social-popup-countdown>This popup closes automatically in <span data-social-popup-seconds>5</span> seconds.</p>
          <button class="social-popup-skip" type="button" data-social-popup-skip>Skip</button>
        </div>
        <div class="social-popup-cards">
          <a class="social-popup-link instagram-link" href="${socialHref("instagram")}" target="_blank" rel="noopener noreferrer" aria-label="Follow Ashish on Instagram"><span class="social-popup-icon instagram-icon">${platformMarks.instagram}</span><span><strong>Instagram</strong><small>Follow Me</small></span>${icon("external", 16)}</a>
          <a class="social-popup-link linkedin-link" href="${socialHref("linkedin")}" target="_blank" rel="noopener noreferrer" aria-label="Connect with Ashish on LinkedIn"><span class="social-popup-icon linkedin-icon">${platformMarks.linkedin}</span><span><strong>LinkedIn</strong><small>Connect With Me</small></span>${icon("external", 16)}</a>
        </div>
      </section>
    </div>`;
  }

  function homePage() {
    const latest = sortedLatest().slice(0, 4);
    const recentlyViewed = storedArray("dde-recent").map(documentById).filter(Boolean).slice(0, 3);
    const technologies = availableTechnologies();
    const roadmapPreview = technologies.slice(0, 3);
    const featuredDocuments = Array.isArray(siteConfig.featuredDocumentIds)
      ? siteConfig.featuredDocumentIds.map(documentById).filter(Boolean)
      : [];
    const now = Date.now();
    const recentlyAdded = allDocuments().filter((doc) => {
      const age = now - new Date(doc.updatedAt).getTime();
      return Number.isFinite(age) && age >= 0 && age < recentlyAddedWindowMs();
    }).length;
    return `<main id="main-content">
      <section class="hero"><div class="hero-grid"><div class="hero-copy"><span class="hero-kicker"><span class="pulse-dot"></span> Learn. Build. Decode Data.</span><h1>Learn. Build.<br><span>Decode Data Engineering.</span></h1><p>Explore practical notes, interview questions, technical concepts, and real-world Data Engineering resources in one place.</p><div class="hero-actions"><a class="button button-primary button-large" href="${href("technologies")}">Explore learning resources ${icon("arrow", 18)}</a><a class="button button-outline button-large" href="${href("interview")}">Explore interview questions ${icon("chevron", 17)}</a></div><div class="hero-trust"><div class="avatar-stack"><span>D</span><span>SQL</span><span>Py</span></div><span>One library. Your next big step.</span></div></div><div class="hero-visual" aria-hidden="true"><div class="visual-glow"></div><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="orbit orbit-three"></div><div class="visual-center">${icon("database", 42)}<span>DATA<br>ENGINEERING</span></div><div class="visual-node node-sql">${icon("database", 19)}<span>SQL</span></div><div class="visual-node node-python">${icon("code", 19)}<span>Python</span></div><div class="visual-node node-cloud">${icon("cloud", 20)}<span>Cloud</span></div><div class="visual-node node-spark">${icon("zap", 19)}<span>Spark</span></div><div class="code-chip"><span>01</span> SELECT * FROM growth;</div></div></div><div class="hero-bottom"><span>BUILT FOR CURIOUS ENGINEERS</span><div class="hero-tech-list"><span>SQL</span><i></i><span>PYTHON</span><i></i><span>SPARK</span><i></i><span>CLOUD</span></div></div></section>
      <section class="stats-section content-wrap"><div class="stat-card"><span class="stat-icon">${icon("grid", 19)}</span><div><strong>${technologies.length}</strong><span>Technologies</span></div></div><div class="stat-card"><span class="stat-icon purple">${icon("file", 19)}</span><div><strong>${documentCount()}</strong><span>PDF documents</span></div></div><div class="stat-card"><span class="stat-icon green">${icon("sparkles", 19)}</span><div><strong>${documentCount()}</strong><span>Learning resources</span></div></div><div class="stat-card"><span class="stat-icon orange">${icon("clock", 19)}</span><div><strong>${recentlyAdded}</strong><span>Recently added</span></div></div></section>
      <section class="content-section content-wrap" id="explore">${sectionHeading("THE LEARNING LIBRARY", "Explore technologies", "Pick a topic and start building your data engineering toolkit.", { href: href("technologies"), label: "Browse all" })}${technologies.length ? `<div class="technology-grid">${technologies.map(technologyCard).join("")}</div>` : emptyState("Your resource library is ready", "Add technology folders and PDF files under data/ to see them here.")}</section>
      <section class="latest-section content-section"><div class="content-wrap">${sectionHeading("FRESH OFF THE PIPELINE", "Featured & latest notes", "Recently updated technical resources and tutorials to keep your learning moving.", { href: href("latest"), label: "View all resources" })}${latest.length ? `<div class="document-list">${latest.map((doc) => docCard(doc, { showTechnology: true })).join("")}</div>` : emptyState("New resources are on the way", "PDFs added to your technology folders will show up here automatically.")}</div></section>
      ${featuredDocuments.length ? `<section class="content-section content-wrap featured-resources">${sectionHeading("CURATED FOR YOU", "Featured study materials", "Hand-picked resources from the site configuration.")}<div class="document-list">${featuredDocuments.map((doc) => docCard(doc, { showTechnology: true })).join("")}</div></section>` : ""}
      ${roadmapPreview.length ? `<section class="content-section content-wrap home-roadmaps">${sectionHeading("RECOMMENDED LEARNING PATHS", "Build your roadmap", "Choose a technology and follow the resources in its learning library.", { href: href("roadmaps"), label: "View roadmaps" })}<div class="roadmap-list">${roadmapPreview.map((technology, index) => `<a class="roadmap-step" href="${href(`technology/${encodeURIComponent(technology.id)}`)}"><span class="roadmap-number">${String(index + 1).padStart(2, "0")}</span><span class="roadmap-art">${artworkImage(technology.id, `${technology.name} roadmap illustration`, "roadmap-image")}</span><span class="roadmap-copy"><strong>${esc(technology.name)}</strong><small>${esc(technology.description)}</small></span><span class="roadmap-count">${technology.documents.length} resources ${icon("arrow", 17)}</span></a>`).join("")}</div></section>` : ""}
      ${recentlyViewed.length ? `<section class="content-section content-wrap recently-viewed">${sectionHeading("PICK UP WHERE YOU LEFT OFF", "Recently viewed", "Your reading history and last page are saved on this device.")}<div class="document-list">${recentlyViewed.map((doc) => docCard(doc, { showTechnology: true, showRecentInfo: true, continueReading: true })).join("")}</div></section>` : ""}
      <section class="cta-band content-wrap"><div class="cta-icon">${icon("message", 25)}</div><div><span class="eyebrow">READY FOR YOUR NEXT INTERVIEW?</span><h2>Practice with purpose.</h2><p>Explore practical interview questions and real-world scenarios, all in one place.</p></div><a class="button button-primary" href="${href("interview")}">Explore interview prep ${icon("arrow", 17)}</a></section>
      <section class="home-about content-wrap"><div class="home-founder-photo-wrap">${founderPhoto("home-founder-photo")}</div><div class="home-about-copy"><span class="eyebrow">ABOUT THE FOUNDER</span><h2>Ashish Zope</h2><strong>Senior Data Engineer · Bajaj Finserv</strong><p>Sharing practical data engineering notes, tutorials, interview guides, and learning roadmaps.</p></div><a class="button button-outline" href="${href("about")}">About Me ${icon("arrow", 17)}</a><div class="home-about-social"><a href="${socialHref("linkedin")}" target="_blank" rel="noopener noreferrer">Connect on LinkedIn ${icon("external", 14)}</a><a href="${socialHref("instagram")}" target="_blank" rel="noopener noreferrer">Follow on Instagram ${icon("external", 14)}</a><a href="${esc(whatsappHref())}" target="_blank" rel="noopener noreferrer">Connect on WhatsApp ${icon("whatsapp", 15)}</a></div></section>
    </main>`;
  }

  function technologiesPage() {
    const technologies = availableTechnologies();
    return `<main id="main-content" class="page-main content-wrap">${breadcrumb([{ label: "Home", href: href("home") }, { label: "Technologies" }])}<div class="page-intro"><span class="eyebrow">THE LEARNING LIBRARY</span><h1>Explore technologies</h1><p>Build your skills with focused notes, tutorials, and practical guides across the data engineering stack.</p><button class="search-field page-search" type="button" data-action="search">${icon("search", 19)}<span>Search technologies and learning resources…</span><kbd>/</kbd></button></div>${technologies.length ? `<div class="technology-grid technology-grid-large">${technologies.map(technologyCard).join("")}</div>` : emptyState("No technology folders found", "Create a folder under data/ and add your PDF resources.")}</main>`;
  }

  function technologyPage(id) {
    const technology = technologyById(id);
    if (!technology) return notFoundPage();
    const documents = technology.documents;
    return `<main id="main-content" class="page-main content-wrap">${breadcrumb([{ label: "Home", href: href("home") }, { label: "Technologies", href: href("technologies") }, { label: technology.name }])}<section class="technology-hero"><span class="technology-icon large">${icon(technology.icon, 30)}</span><div><span class="eyebrow">TECHNOLOGY LIBRARY</span><h1>${esc(technology.name)}</h1><p>${esc(technology.description)}</p><span class="resource-count">${documents.length} ${documents.length === 1 ? "resource" : "resources"}</span></div></section><div class="list-heading"><div><h2>Learning resources</h2><p>Browse and search this collection.</p></div><label class="inline-search">${icon("search", 18)}<input type="search" placeholder="Search in ${esc(technology.name)}…" aria-label="Search ${esc(technology.name)} resources" data-filter-list><kbd>/</kbd></label></div><div class="document-list filtered-list">${documents.length ? documents.map((doc) => docCard({ ...doc, technology: technology.name, technologyId: technology.id }, { showTags: true })).join("") : emptyState("This folder is ready for resources", "Add PDFs to this technology folder and they'll appear here after the next deployment.")}</div><p class="filter-empty" hidden>No resources match that search. Try another keyword.</p></main>`;
  }

  function latestPage() {
    const documents = sortedLatest();
    return `<main id="main-content" class="page-main content-wrap">${breadcrumb([{ label: "Home", href: href("home") }, { label: "Latest resources" }])}<div class="page-intro compact"><span class="eyebrow">RECENTLY UPDATED</span><h1>Latest resources</h1><p>Freshly added PDFs from across the learning library.</p></div>${documents.length ? `<div class="document-list">${documents.map((doc) => docCard(doc, { showTechnology: true })).join("")}</div>` : emptyState("No PDFs yet", "New resources will appear here when you add PDFs under data/.")}</main>`;
  }

  function interviewPage() {
    const groups = [
      ["SQL & PostgreSQL interview preparation", /sql|postgres|window.?function|query.?optimization/i],
      ["Python interview preparation", /python|programming|coding/i],
      ["PySpark & big data", /pyspark|spark|databricks|delta.?lake/i],
      ["Data engineering & architecture", /etl|elt|cdc|scd|medallion|pipeline|warehouse|architecture|data.?engineering|scenario|case.?study/i],
      ["Cloud data engineering", /cloud|aws|azure|gcp|bigquery|snowflake|airflow/i]
    ];
    const docs = allDocuments();
    const used = new Set();
    const sections = groups.map(([title, pattern], index) => {
      const matches = docs.filter((doc) => pattern.test(`${doc.title} ${doc.technology} ${doc.tags.join(" ")}`) && !used.has(doc.id));
      matches.forEach((doc) => used.add(doc.id));
      return matches.length ? `<section class="interview-group"><div class="group-title"><span class="group-index">${String(index + 1).padStart(2, "0")}</span><div><h2>${esc(title)}</h2><p>${matches.length} ${matches.length === 1 ? "resource" : "resources"}</p></div></div><div class="document-list">${matches.map((doc) => docCard(doc, { showTechnology: true })).join("")}</div></section>` : "";
    }).join("");
    const remaining = docs.filter((doc) => !used.has(doc.id));
    return `<main id="main-content" class="page-main content-wrap">${breadcrumb([{ label: "Home", href: href("home") }, { label: "Interview preparation" }])}<div class="page-intro compact"><span class="eyebrow">PREPARE WITH CONFIDENCE</span><h1>Data Engineering Interview Preparation</h1><p>Find SQL, Python, Spark, cloud, and real-world scenario resources from your existing learning library.</p></div>${sections || emptyState("Interview resources will appear here", "Add PDFs with terms like interview, questions, scenarios, or architecture in their filename to categorize them automatically.")}${remaining.length ? `<section class="interview-group"><div class="group-title"><span class="group-index">+</span><div><h2>More resources to explore</h2><p>Related materials from your library</p></div></div><div class="document-list">${remaining.map((doc) => docCard(doc, { showTechnology: true })).join("")}</div></section>` : ""}</main>`;
  }

  function searchPage(query) {
    const results = searchResults(query);
    const technologies = searchTechnologyResults(query);
    const resultCount = results.length + technologies.length;
    return `<main id="main-content" class="page-main content-wrap">${breadcrumb([{ label: "Home", href: href("home") }, { label: "Search" }])}<div class="page-intro compact"><span class="eyebrow">SEARCH THE LIBRARY</span><h1 data-search-heading>${query ? `Results for “${esc(query)}”` : "Find your next resource"}</h1><label class="inline-search search-page-input">${icon("search", 18)}<input type="search" value="${esc(query)}" placeholder="Try “SQL window functions”…" aria-label="Search all resources" data-search-page><kbd>↵</kbd></label><p><span data-search-count>${resultCount}</span> <span data-search-count-label>${resultCount === 1 ? "result" : "results"}</span> found</p></div><div class="search-page-matches" data-search-matches>${searchMatchesMarkup(query)}</div></main>`;
  }

  function searchMatchesMarkup(query) {
    const documents = searchResults(query);
    const technologies = searchTechnologyResults(query);
    if (!documents.length && !technologies.length) {
      return emptyState(query ? "No matching resources" : "Search by topic or technology", query ? "Try a different phrase, technology name, or keyword." : "Search filenames and technology folders to find a resource.");
    }
    return `${technologies.length ? `<section class="search-technology-section"><h2>Technologies</h2><div class="technology-grid search-technology-grid">${technologies.map(technologyCard).join("")}</div></section>` : ""}${documents.length ? `<section class="search-document-section"><h2>Learning resources</h2><div class="document-list search-page-results">${documents.map((doc) => docCard(doc, { showTechnology: true })).join("")}</div></section>` : ""}`;
  }

  function documentPage(id) {
    const doc = documentById(id);
    if (!doc) return notFoundPage();
    const viewed = storedArray("dde-recent").filter((item) => item !== id);
    viewed.unshift(id);
    const recentIds = new Set(viewed.slice(0, 12));
    localStorage.setItem("dde-recent", JSON.stringify(Array.from(recentIds)));
    const viewedAt = storedRecord(recentlyViewedAtKey);
    viewedAt[id] = Date.now();
    Object.keys(viewedAt).forEach((documentId) => {
      if (!recentIds.has(documentId)) delete viewedAt[documentId];
    });
    localStorage.setItem(recentlyViewedAtKey, JSON.stringify(viewedAt));
    const related = allDocuments().filter((item) => item.id !== id && (item.technologyId === doc.technologyId || item.tags.some((tag) => doc.tags.includes(tag)))).slice(0, 3);
    const src = fileUrl(doc);
    return `<main id="main-content" class="viewer-main content-wrap">${breadcrumb([{ label: "Home", href: href("home") }, { label: "Technologies", href: href("technologies") }, { label: doc.technology, href: href(`technology/${encodeURIComponent(doc.technologyId)}`) }, { label: doc.title }])}<div class="pdf-toolbar" role="toolbar" aria-label="PDF viewer controls">
      <button class="pdf-back-button" type="button" data-action="pdf-back">${icon("chevron", 17)}<span>Back</span></button>
      <div class="pdf-toolbar-title"><strong title="${esc(doc.title)}">${esc(doc.title)}</strong><small>${esc(doc.technology)} <span class="meta-dot"></span> ${esc(formatSize(doc.size))}</small></div>
      <div class="pdf-toolbar-controls">
        <div class="pdf-page-controls"><button class="icon-button" type="button" aria-label="Previous page" data-pdf-page="-1">${icon("chevron", 17)}</button><label><input type="number" value="1" min="1" aria-label="PDF page number" data-pdf-page-input><span>/ <span data-page-count>—</span></span></label><button class="icon-button next-page" type="button" aria-label="Next page" data-pdf-page="1">${icon("chevron", 17)}</button></div>
        <div class="pdf-zoom-controls"><button class="icon-button" type="button" aria-label="Zoom out" data-pdf-zoom="-10">${icon("minus", 17)}</button><span data-zoom-label>100%</span><button class="icon-button" type="button" aria-label="Zoom in" data-pdf-zoom="10">${icon("plus", 17)}</button></div>
        <button class="icon-button fullscreen-button" type="button" aria-label="Toggle full screen" data-fullscreen>${icon("max", 17)}</button>
        <a class="icon-button pdf-download-button" href="${esc(src)}" download="${esc(doc.filename)}" aria-label="Download ${esc(doc.title)}" data-download="${esc(doc.id)}">${icon("download", 18)}<span>Download</span></a>
      </div>
    </div>
    <div class="pdf-viewer" data-viewer data-pdf-viewer data-pdf-src="${esc(src)}">
      <div class="pdf-loading" role="status" data-pdf-loading><span class="pdf-loading-spinner"></span><span data-pdf-loading-label>Preparing your document…</span></div>
      <section class="pdf-error" role="alert" data-pdf-error hidden><span class="pdf-error-icon">${icon("file", 26)}</span><h2>This PDF couldn't be displayed</h2><p data-pdf-error-message>The in-app reader couldn't open this document. Please try again or download the file.</p><div><button class="button button-outline" type="button" data-pdf-retry>Try again</button><a class="button button-primary" href="${esc(src)}" download="${esc(doc.filename)}" data-download="${esc(doc.id)}">${icon("download", 16)} Download PDF</a></div></section>
      <div class="pdf-pages" data-pdf-pages aria-label="PDF pages" hidden></div>
    </div>
    ${related.length ? `<section class="related-section">${sectionHeading("KEEP LEARNING", "Related resources", "Continue exploring this topic.")}<div class="document-list">${related.map((item) => docCard(item, { showTechnology: true })).join("")}</div></section>` : ""}</main>`;
  }

  function roadmapsPage() {
    const techs = availableTechnologies();
    return `<main id="main-content" class="page-main content-wrap">${breadcrumb([{ label: "Home", href: href("home") }, { label: "Roadmaps" }])}<div class="page-intro compact"><span class="eyebrow">YOUR LEARNING PATH</span><h1>Build your data engineering roadmap</h1><p>Explore the technologies in your library in a flexible sequence. Start with what you know and follow the resources that move you forward.</p></div>${techs.length ? `<div class="roadmap-list">${techs.map((tech, index) => `<a class="roadmap-step" href="${href(`technology/${encodeURIComponent(tech.id)}`)}"><span class="roadmap-number">${String(index + 1).padStart(2, "0")}</span><span class="roadmap-art">${artworkImage(tech.id, `${tech.name} roadmap illustration`, "roadmap-image")}</span><span class="roadmap-copy"><strong>${esc(tech.name)}</strong><small>${esc(tech.description)}</small></span><span class="roadmap-count">${tech.documents.length} resources ${icon("arrow", 17)}</span></a>`).join("")}</div>` : emptyState("Your roadmap starts with a folder", "Add technology folders and PDFs under data/ to build your learning path.")}</main>`;
  }

  function communityImpactSection() {
    const cards = [
      ["totalVisitors", "Total Website Visitors", "user"],
      ["totalPageViews", "Total Page Views", "eye"],
      ["totalPdfDownloads", "Total PDF Downloads", "download"],
      ["visitorsToday", "Visitors Today", "clock"],
      ["downloadsThisMonth", "Downloads This Month", "workflow"],
      ["totalLearningResources", "Total Learning Resources", "layers"]
    ];
    return `<section class="community-impact" data-community-impact aria-labelledby="community-impact-title">
      <div class="community-impact-heading">
        <span class="eyebrow">COMMUNITY IMPACT</span>
        <h2 id="community-impact-title">Our Growing Data Engineering Community</h2>
        <p>Every visit, every download and every learning interaction helps us grow together.</p>
      </div>
      <p class="community-status" data-community-status role="status" aria-live="polite">Live statistics are unavailable until GA4 and the Cloudflare Worker are configured. No sample figures are displayed.</p>
      <button class="button button-outline community-retry" type="button" data-community-retry hidden>Retry loading statistics</button>
      <div class="community-impact-data" data-community-data hidden>
        <div class="community-stats-grid">${cards.map(([key, label, iconName]) => `<article class="community-stat-card"><span class="community-stat-icon">${icon(iconName, 19)}</span><div><strong data-community-stat="${key}" aria-label="${label}"></strong><span>${label}</span></div></article>`).join("")}</div>
        <section class="community-chart-panel" aria-labelledby="community-chart-title">
          <div class="community-chart-heading"><div><h3 id="community-chart-title">Community growth</h3><p data-community-monthly-summary></p></div><span>Last 30 days</span></div>
          <div class="community-chart" data-community-chart></div>
          <div class="community-chart-legend"><span><i class="legend-daily"></i>Daily visitors</span><span><i class="legend-monthly"></i>Monthly visitors</span><span><i class="legend-downloads"></i>Cumulative PDF downloads</span></div>
        </section>
        <section class="community-resources" aria-labelledby="community-resources-title">
          <div class="community-resources-heading"><span class="eyebrow">LEARNING LIBRARY</span><h3 id="community-resources-title">Most Downloaded Resources</h3></div>
          <ol class="community-resource-list" data-community-resource-list></ol>
          <p class="community-resource-empty" data-community-resource-empty hidden>No published PDF has a recorded download yet.</p>
        </section>
      </div>
      <p class="community-powered"><strong>Powered by the Decode Data Engineer Community</strong><span>Download counts measure button clicks; only aggregated statistics are shown, never visitor identifiers.</span></p>
    </section>`;
  }

  function aboutPage() {
    return `<main id="main-content" class="page-main content-wrap">
      ${breadcrumb([{ label: "Home", href: href("home") }, { label: "About" }])}
      <section class="about-me-grid">
        <aside class="founder-profile">
          <div class="founder-photo-wrap">${founderPhoto("founder-photo")}</div>
          <div class="founder-profile-copy">
            <span class="eyebrow">FOUNDER & CREATOR</span><h1>Ashish Zope</h1>
            <p class="founder-role">Senior Data Engineer</p><p class="founder-company">Bajaj Finserv</p>
            <dl class="founder-facts"><div><dt>Location</dt><dd>Maharashtra, India</dd></div><div><dt>Education</dt><dd>SunBeam Institute of Information Technology, Pune-Karad</dd></div></dl>
            <div class="founder-social-links">
              <a href="${socialHref("linkedin")}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.36 4.26 5.43zM5.36 7.43c-1.14 0-2.06-.92-2.06-2.06s.92-2.06 2.06-2.06 2.06.92 2.06 2.06-.92 2.06-2.06 2.06m1.78 13.02H3.58V9h3.56z"/></svg>Connect on LinkedIn</a>
              <a href="${socialHref("instagram")}" target="_blank" rel="noopener noreferrer"><svg class="instagram-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="instagram-flash" cx="18" cy="6" r="1"/></svg>Follow on Instagram</a>
              <a href="${socialHref("portal")}" target="_blank" rel="noopener noreferrer">${icon("external", 15)}View portal</a>
              <a href="${esc(whatsappHref())}" target="_blank" rel="noopener noreferrer">${icon("whatsapp", 15)}Connect on WhatsApp</a>
            </div>
          </div>
        </aside>
        <div class="about-me-content">
          <span class="eyebrow">ABOUT ME</span><h2>Building practical data solutions and sharing what I learn.</h2>
          <p>I am Ashish Zope, a Senior Data Engineer at Bajaj Finserv, passionate about building scalable data platforms and solving real-world data engineering problems.</p>
          <p>My professional interests include SQL, PostgreSQL, Python, PySpark, Databricks, ETL/ELT pipelines, data architecture and cloud data engineering.</p>
          <p>Through Decode Data Engineer, I aim to simplify complex technical concepts and make practical data engineering knowledge accessible to everyone.</p>
          <p>I regularly create and share technical notes, interview preparation guides, real-world scenarios, hands-on tutorials and learning roadmaps to help aspiring and experienced data engineers grow their skills.</p>
          <p class="about-vision">My vision is simple: <strong>Learn. Build. Decode Data.</strong></p>
          <div class="expertise-list"><span>SQL</span><span>PostgreSQL</span><span>Python</span><span>PySpark</span><span>Databricks</span><span>ETL / ELT</span><span>Data Engineering</span><span>Data Architecture</span><span>Cloud Data Engineering</span><span>Big Data Technologies</span></div>
        </div>
      </section>
      ${communityImpactSection()}
      <div class="about-values">
        <article><span>${icon("database", 22)}</span><h2>One home for learning</h2><p>Notes, tutorials, interview guides, and scenarios organized around the tools you use.</p></article>
        <article><span>${icon("sparkles", 22)}</span><h2>Always growing</h2><p>New folders and PDF resources flow into the library automatically as it grows.</p></article>
        <article><span>${icon("message", 22)}</span><h2>Stay connected</h2><p>Follow along on social media, or reach me directly through WhatsApp.</p></article>
      </div>
      <section class="feedback-panel">
        <div><span class="eyebrow">HELP IMPROVE THE LIBRARY</span><h2>Feedback & resource requests</h2><p>Choose a category and share your details. WhatsApp opens with your message as a draft; it is only sent if you press Send there.</p></div>
        <form class="feedback-form" data-feedback-form novalidate>
          <label for="feedback-type">Request type</label>
          <select id="feedback-type" name="type" data-feedback-type required aria-describedby="feedback-error">
            <option value="" selected disabled>Select a request type</option>
            <option value="New Study Material Request">New Study Material Request</option>
            <option value="Request for PDF / Notes">Request for PDF / Notes</option>
            <option value="Content Correction">Content Correction</option>
            <option value="Technical Issue / Bug Report">Technical Issue / Bug Report</option>
            <option value="Website Improvement Suggestion">Website Improvement Suggestion</option>
            <option value="Feedback / Appreciation">Feedback / Appreciation</option>
            <option value="Collaboration / Partnership">Collaboration / Partnership</option>
            <option value="Other">Other</option>
          </select>
          <label for="feedback-details">Details</label>
          <textarea id="feedback-details" name="details" data-feedback-details rows="4" maxlength="5000" placeholder="Please describe your feedback or request in detail..." required aria-describedby="feedback-note feedback-error"></textarea>
          <div class="feedback-form-actions"><span class="feedback-character-count" data-feedback-character-count>0 / 5000</span><button class="button button-primary" type="submit">Send via WhatsApp ${icon("whatsapp", 17)}</button></div>
          <p class="feedback-error" id="feedback-error" data-feedback-error role="alert" hidden></p>
          <p class="feedback-status" data-feedback-status role="status" aria-live="polite"></p>
          <p class="feedback-note" id="feedback-note">The portal does not store or send your request. Review the WhatsApp draft and press Send to contact Ashish.</p>
        </form>
      </section>
    </main>`;
  }

  function communityChartSvg(chart) {
    const width = 720;
    const height = 190;
    const left = 18;
    const right = 18;
    const top = 14;
    const bottom = 28;
    const plotWidth = width - left - right;
    const plotHeight = height - top - bottom;
    const series = [
      { key: "dailyVisitors", className: "chart-daily" },
      { key: "monthlyVisitors", className: "chart-monthly" },
      { key: "cumulativeDownloads", className: "chart-downloads" }
    ];
    const lines = series.map(({ key, className }) => {
      const maximum = Math.max(1, ...chart.map((day) => day[key]));
      const points = chart.map((day, index) => {
        const x = left + index / Math.max(1, chart.length - 1) * plotWidth;
        const y = top + (1 - day[key] / maximum) * plotHeight;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(" ");
      return `<polyline class="community-chart-line ${className}" points="${points}"/>`;
    }).join("");
    const dateLabel = (value) => new Date(`${value}T00:00:00Z`).toLocaleDateString(undefined, { month: "short", day: "numeric", timeZone: "UTC" });
    const start = dateLabel(chart[0].date);
    const end = dateLabel(chart[chart.length - 1].date);
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="community-chart-svg-title community-chart-svg-desc">
      <title id="community-chart-svg-title">Community visitor and PDF download trends</title>
      <desc id="community-chart-svg-desc">Daily visitors, cumulative unique visitors for each month, and total PDF downloads over the last 30 days. Each line is scaled independently.</desc>
      <line class="community-chart-grid" x1="${left}" y1="${top}" x2="${width - right}" y2="${top}"/>
      <line class="community-chart-grid" x1="${left}" y1="${top + plotHeight / 2}" x2="${width - right}" y2="${top + plotHeight / 2}"/>
      <line class="community-chart-grid" x1="${left}" y1="${top + plotHeight}" x2="${width - right}" y2="${top + plotHeight}"/>
      ${lines}
      <text class="community-chart-date" x="${left}" y="${height - 5}">${esc(start)}</text>
      <text class="community-chart-date" x="${width - right}" y="${height - 5}" text-anchor="end">${esc(end)}</text>
    </svg>`;
  }

  function animateCommunityCount(element, value) {
    const format = new Intl.NumberFormat();
    if (value === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.textContent = format.format(value);
      return;
    }
    const start = performance.now();
    const duration = 650;
    const animate = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      element.textContent = format.format(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }

  function displayCommunityStats(section, stats) {
    const format = new Intl.NumberFormat();
    section.querySelectorAll("[data-community-stat]").forEach((element) => {
      animateCommunityCount(element, stats[element.dataset.communityStat]);
    });
    section.querySelector("[data-community-monthly-summary]").textContent =
      `${format.format(stats.visitorsThisMonth)} unique visitors this month`;
    section.querySelector("[data-community-chart]").innerHTML = communityChartSvg(stats.chart);

    const resources = stats.topResources.map((resource) => {
      const document = documentById(resource.resourceId);
      if (!document) return "";
      return `<li><a href="${href(`document/${encodeURIComponent(document.id)}`)}"><span><strong>${esc(document.title)}</strong><small>${esc(document.technology)}</small></span><span class="community-resource-downloads">${icon("download", 16)}${format.format(resource.downloads)}</span></a></li>`;
    }).filter(Boolean);
    const list = section.querySelector("[data-community-resource-list]");
    list.innerHTML = resources.join("");
    section.querySelector("[data-community-resource-empty]").hidden = resources.length > 0;
    section.querySelector("[data-community-data]").hidden = false;
    section.querySelector("[data-community-status]").hidden = true;
    section.querySelector("[data-community-retry]").hidden = true;
  }

  async function loadCommunityStats(section) {
    const status = section.querySelector("[data-community-status]");
    const retry = section.querySelector("[data-community-retry]");
    const data = section.querySelector("[data-community-data]");
    status.hidden = false;
    retry.hidden = true;
    data.hidden = true;
    section.setAttribute("aria-busy", "true");
    status.textContent = "Loading verified community statistics…";
    try {
      const stats = await window.DDEAnalytics.getStats();
      if (!section.isConnected) return;
      displayCommunityStats(section, stats);
    } catch (error) {
      if (!section.isConnected) return;
      console.warn("Could not load live community statistics:", error);
      status.textContent = error.message.startsWith("Configure")
        ? error.message
        : "Live statistics are temporarily unavailable. Please try again shortly.";
      retry.hidden = false;
    } finally {
      if (section.isConnected) section.setAttribute("aria-busy", "false");
    }
  }

  function initializeCommunityStats() {
    const section = app.querySelector("[data-community-impact]");
    if (!section) return;
    const retry = section.querySelector("[data-community-retry]");
    retry.addEventListener("click", () => loadCommunityStats(section));
    if (!window.DDEAnalytics?.configured) return;
    loadCommunityStats(section);
  }

  function notFoundPage() {
    return `<main id="main-content" class="page-main content-wrap not-found"><span class="not-found-code">404</span><h1>We couldn't find that page.</h1><p>The link may be outdated, or the resource may have moved.</p><a class="button button-primary" href="${href("home")}">${icon("home", 17)} Back to home</a></main>`;
  }

  function searchOverlay() {
    if (!searchOpen) return "";
    const suggestions = availableTechnologies().slice(0, 4).map((technology) => technology.name);
    return `<div class="search-backdrop" data-action="close-search"><section class="search-dialog" role="dialog" aria-modal="true" aria-label="Search resources"><div class="search-dialog-input">${icon("search", 20)}<input type="search" placeholder="Search technologies, topics, and PDFs…" aria-label="Search resources" data-global-search autofocus><kbd>ESC</kbd><button class="icon-button" type="button" aria-label="Close search" data-action="close-search">${icon("close", 19)}</button></div><div class="search-suggestions"><span>EXPLORE TECHNOLOGIES</span><div>${suggestions.map((item) => `<button type="button" data-search-suggestion="${esc(item)}">${esc(item)}</button>`).join("")}</div></div><div class="search-live-results" data-search-results><p class="search-hint">Start typing to search your learning library.</p></div><div class="search-dialog-footer"><span>Search by technology, topic, or document name</span><span><kbd>↵</kbd> to see all results</span></div></section></div>`;
  }

  function render() {
    const { parts, params } = route();
    const page = parts[0] || "home";
    const active = page === "technology" || page === "document" ? "technology" : page;
    let content;
    switch (page) {
      case "home": content = homePage(); break;
      case "technologies": content = technologiesPage(); break;
      case "technology": content = technologyPage(parts[1] || ""); break;
      case "latest": content = latestPage(); break;
      case "saved": content = savedPage(); break;
      case "interview": content = interviewPage(); break;
      case "search": content = searchPage(params.get("q") || ""); break;
      case "document": content = documentPage(parts.slice(1).join("/")); break;
      case "roadmaps": content = roadmapsPage(); break;
      case "about": content = aboutPage(); break;
      default: content = notFoundPage();
    }
    const viewer = page === "document" && !!documentById(parts.slice(1).join("/"));
    const showSocialPopup = socialPopupOpen && (page !== "document" || socialPopupManuallyOpened);
    const bottomActive = page === "technology" || page === "document" ? "technologies" : active;
    app.innerHTML = `${header(active)}${technologyStrip(page, parts, params)}${content}${footer()}${bottomNav(bottomActive)}${searchOverlay()}${socialPopup(showSocialPopup)}<button class="floating-search" type="button" aria-label="Search resources" data-action="search">${icon("search", 19)}</button><button class="back-to-top" type="button" aria-label="Back to top" data-action="top">${icon("top", 19)}</button>`;
    document.body.classList.toggle("viewer-page", viewer);
    document.body.classList.toggle("social-popup-open", showSocialPopup);
    document.body.classList.toggle("has-social-actions", !showSocialPopup);
    if (showSocialPopup) startSocialPopupCountdown();
    if (viewer) initializePdfViewer(app.querySelector("[data-pdf-viewer]"));
    else {
      pdfViewerRequest++;
      pdfViewerController?.destroy();
      pdfViewerController = null;
    }
    const title = page === "home"
      ? "Decode Data Engineer | Data Engineering Notes & Interview Preparation"
      : `${page === "technology" ? technologyById(parts[1])?.name || "Technology" : page === "document" ? documentById(parts.slice(1).join("/"))?.title || "Document" : page === "search" ? (params.get("q") ? `Search “${params.get("q")}”` : "Search") : page === "not-found" ? "Not found" : page.charAt(0).toUpperCase() + page.slice(1)} | Decode Data Engineer`;
    document.title = title;
    updatePageMetadata(page, parts, params, title);
    if (page === "about") initializeCommunityStats();
    const analyticsRoute = location.hash || href("home");
    if (analyticsRoute !== lastAnalyticsRoute) {
      lastAnalyticsRoute = analyticsRoute;
      const currentDocument = page === "document" ? documentById(parts.slice(1).join("/")) : null;
      window.DDEAnalytics?.trackPageView(page, parts, currentDocument?.id || "");
    }
    if (page === "search") {
      const input = app.querySelector("[data-search-page]");
      if (input) input.focus({ preventScroll: true });
    }
    if (showSocialPopup) requestAnimationFrame(() => app.querySelector("[data-social-popup-close]")?.focus({ preventScroll: true }));
    if (searchOpen) requestAnimationFrame(() => app.querySelector("[data-global-search]")?.focus());
  }

  function updatePageMetadata(page, parts, params, title) {
    const descriptions = {
      home: "Explore SQL, Python, PySpark, Databricks, cloud, and Data Engineering notes, interview preparation, roadmaps, and practical learning resources.",
      technologies: "Browse technology-specific Data Engineering notes, tutorials, roadmaps, and interview resources.",
      latest: "Discover the latest Data Engineering learning resources and technical PDF notes.",
      saved: "Return to your locally bookmarked Data Engineering resources.",
      interview: "Prepare for Data Engineering interviews with SQL, Python, Spark, cloud, and real-world scenario resources.",
      roadmaps: "Explore technology-wise learning paths and build your Data Engineering skills step by step.",
      about: "Learn about Decode Data Engineer, connect with Ashish Zope, or send feedback and resource requests.",
      search: "Search the Decode Data Engineer library by technology, topic, keyword, or PDF title.",
      "not-found": "The requested Decode Data Engineer page or resource could not be found."
    };
    const documentRecord = page === "document" ? documentById(parts.slice(1).join("/")) : null;
    const technologyRecord = page === "technology" ? technologyById(parts[1]) : null;
    const searchQuery = params.get("q") || "";
    const description = documentRecord
      ? `Read ${documentRecord.title}, a ${documentRecord.technology} learning resource, in the Decode Data Engineer PDF reader.`
      : technologyRecord
        ? `Explore ${technologyRecord.name} notes, tutorials, and Data Engineering learning resources.`
        : page === "search" && searchQuery
          ? `Search Decode Data Engineer resources for ${searchQuery}. Find matching technology libraries and PDF notes.`
          : descriptions[page] || descriptions.home;
    const setMetaContent = (selector, attributes, content) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement("meta");
        Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
        document.head.append(element);
      }
      element.content = content;
    };
    setMetaContent('meta[name="description"]', { name: "description" }, description);
    setMetaContent('meta[property="og:title"]', { property: "og:title" }, title);
    setMetaContent('meta[property="og:description"]', { property: "og:description" }, description);
    setMetaContent('meta[property="og:url"]', { property: "og:url" }, location.href);
    const socialImage = new URL("./images/technology/data-engineering.webp", location.href).href;
    setMetaContent('meta[property="og:image"]', { property: "og:image" }, socialImage);
    setMetaContent('meta[name="twitter:image"]', { name: "twitter:image" }, socialImage);
    setMetaContent('meta[name="twitter:title"]', { name: "twitter:title" }, title);
    setMetaContent('meta[name="twitter:description"]', { name: "twitter:description" }, description);
    const themeColor = document.head.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = document.documentElement.dataset.theme === "dark" ? "#0b1120" : "#f4f6fb";
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = new URL("./", location.href).href;
  }

  function showLiveResults(query) {
    const target = app.querySelector("[data-search-results]");
    if (!target) return;
    const documents = searchResults(query).slice(0, 6);
    const technologies = searchTechnologyResults(query).slice(0, 3);
    if (!normalizedSearchTerms(query).length) {
      target.innerHTML = `<p class="search-hint">Start typing to search your learning library.</p>`;
      return;
    }
    const total = searchResults(query).length + searchTechnologyResults(query).length;
    target.innerHTML = total
      ? technologies.map((technology) => `<a class="search-result" href="${href(`technology/${encodeURIComponent(technology.id)}`)}"><span class="search-result-icon">${icon(technology.icon, 18)}</span><span><strong>${esc(technology.name)}</strong><small>Technology · ${technology.documents.length} ${technology.documents.length === 1 ? "resource" : "resources"}</small></span>${icon("arrow", 17)}</a>`).join("")
        + documents.map((doc) => `<a class="search-result" href="${href(`document/${encodeURIComponent(doc.id)}`)}"><span class="search-result-icon">${icon("file", 18)}</span><span><strong>${esc(doc.title)}</strong><small>${esc(doc.technology)}</small></span>${icon("arrow", 17)}</a>`).join("")
        + `<a class="search-all" href="${href(`search?q=${encodeURIComponent(query.trim())}`)}">See all ${total} results ${icon("arrow", 16)}</a>`
      : `<p class="search-hint">No matches found. Try a technology or filename.</p>`;
  }

  function setTheme() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("dde-theme", next);
    render();
  }

  function showPdfViewerError(root, message) {
    const loading = root.querySelector("[data-pdf-loading]");
    const pages = root.querySelector("[data-pdf-pages]");
    const panel = root.querySelector("[data-pdf-error]");
    if (loading) loading.hidden = true;
    if (pages) pages.hidden = true;
    if (panel) {
      panel.hidden = false;
      const messageElement = panel.querySelector("[data-pdf-error-message]");
      if (messageElement) messageElement.textContent = message;
    }
  }

  function initializePdfViewer(root) {
    if (!root) return;
    const request = ++pdfViewerRequest;
    pdfViewerController?.destroy();
    pdfViewerController = null;
    import("./pdf-viewer.js").then(({ createPdfViewer }) => {
      if (request !== pdfViewerRequest || !root.isConnected) return;
      const controller = createPdfViewer({
        root,
        src: root.dataset.pdfSrc,
        initialPage: Number(storedRecord(readingProgressKey)[route().parts.slice(1).join("/")]?.page) || 1,
        onPageChange(page, total) {
          const input = app.querySelector("[data-pdf-page-input]");
          const totalElement = app.querySelector("[data-page-count]");
          if (input) { input.value = String(page); input.max = String(total); }
          if (totalElement) totalElement.textContent = String(total);
          const previous = app.querySelector('[data-pdf-page="-1"]');
          const next = app.querySelector('[data-pdf-page="1"]');
          if (previous) previous.disabled = page <= 1;
          if (next) next.disabled = page >= total;
          const documentId = route().parts.slice(1).join("/");
          const progress = storedRecord(readingProgressKey);
          progress[documentId] = { page, total, updatedAt: Date.now() };
          const recentIds = new Set(storedArray("dde-recent").slice(0, 12));
          Object.keys(progress).forEach((id) => {
            if (!recentIds.has(id)) delete progress[id];
          });
          localStorage.setItem(readingProgressKey, JSON.stringify(progress));
        },
        onZoomChange(zoom) {
          const label = app.querySelector("[data-zoom-label]");
          if (label) label.textContent = `${Math.round(zoom * 100)}%`;
        }
      });
      if (request !== pdfViewerRequest) {
        controller.destroy();
        return;
      }
      pdfViewerController = controller;
      controller.ready.catch((error) => {
        if (request === pdfViewerRequest) console.error("Could not render the PDF:", error);
      });
    }).catch((error) => {
      if (request !== pdfViewerRequest || !root.isConnected) return;
      console.error("Could not load the in-app PDF reader:", error);
      showPdfViewerError(root, "The in-app reader couldn't start. Please try again or download this PDF.");
    });
  }

  function updatePdfPage() {
    const input = app.querySelector("[data-pdf-page-input]");
    const page = Number(input?.value);
    if (Number.isInteger(page) && page > 0) pdfViewerController?.goToPage(page);
  }

  function handleClick(event) {
    if (event.target.closest("[data-social-popup-open]")) {
      window.clearTimeout(socialPopupExitTimer);
      socialPopupExitTimer = 0;
      socialPopupClosing = false;
      socialPopupOpen = true;
      socialPopupManuallyOpened = true;
      socialPopupDeadline = Date.now() + 5000;
      render();
      return;
    }
    if (event.target.closest("[data-social-popup-close], [data-social-popup-skip]") || event.target.matches("[data-social-popup-backdrop]")) {
      closeSocialPopup();
      return;
    }
    const previewToggle = event.target.closest("[data-folder-preview-toggle]");
    if (previewToggle) {
      const expanded = previewToggle.getAttribute("aria-expanded") !== "true";
      previewToggle.setAttribute("aria-expanded", String(expanded));
      previewToggle.closest("[data-folder-card]")?.classList.toggle("preview-open", expanded);
      return;
    }
    const shareButton = event.target.closest("[data-share-document]");
    if (shareButton) {
      void shareDocument(shareButton.dataset.shareDocument);
      return;
    }
    const action = event.target.closest("[data-action]");
    if (action) {
      const name = action.dataset.action;
      if (name === "search") { event.preventDefault(); searchOpen = true; render(); }
      if (name === "close-search" && (event.target === action || action.classList.contains("icon-button"))) { searchOpen = false; render(); }
      if (name === "theme") setTheme();
      if (name === "menu") { mobileOpen = !mobileOpen; render(); }
      if (name === "top") window.scrollTo({ top: 0, behavior: "smooth" });
      if (name === "pdf-back") {
        const id = route().parts.slice(1).join("/");
        const doc = documentById(id);
        const fallback = doc ? href(`technology/${encodeURIComponent(doc.technologyId)}`) : href("technologies");
        location.hash = previousAppHash.startsWith("#/") ? previousAppHash : fallback;
      }
    }
    if (event.target.closest("[data-pdf-retry]")) initializePdfViewer(app.querySelector("[data-pdf-viewer]"));
    const suggestion = event.target.closest("[data-search-suggestion]");
    if (suggestion) {
      const input = app.querySelector("[data-global-search]");
      if (input) { input.value = suggestion.dataset.searchSuggestion; input.dispatchEvent(new Event("input", { bubbles: true })); }
    }
    const favorite = event.target.closest("[data-favorite]");
    if (favorite) {
      const id = favorite.dataset.favorite;
      let favorites = storedArray("dde-favorites");
      if (favorites.includes(id)) {
        favorites = favorites.filter((item) => item !== id);
        toast("Removed from your saved resources");
      } else {
        favorites.unshift(id);
        toast("Resource saved to your bookmarks");
      }
      localStorage.setItem("dde-favorites", JSON.stringify(favorites));
      const pressed = favorites.includes(id);
      favorite.classList.toggle("is-favorite", pressed);
      favorite.setAttribute("aria-pressed", String(pressed));
      favorite.setAttribute("aria-label", pressed ? "Remove bookmark" : "Save bookmark");
      if (!pressed && route().parts[0] === "saved") render();
    }
    const pageButton = event.target.closest("[data-pdf-page]");
    if (pageButton) pdfViewerController?.stepPage(Number(pageButton.dataset.pdfPage));
    const zoomButton = event.target.closest("[data-pdf-zoom]");
    if (zoomButton) pdfViewerController?.zoomBy(Number(zoomButton.dataset.pdfZoom) / 100);
    if (event.target.closest("[data-fullscreen]")) {
      const viewer = app.querySelector(".viewer-main");
      if (!document.fullscreenElement) {
        if (!viewer?.requestFullscreen) {
          toast("Full-screen viewing is not supported in this browser.");
          return;
        }
        viewer.requestFullscreen().catch(() => toast("Could not open full-screen viewing."));
      } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => toast("Could not exit full-screen viewing."));
      }
    }
  }

  function handleInput(event) {
    if (event.target.matches("[data-feedback-details]")) {
      const textarea = event.target;
      const form = textarea.closest("[data-feedback-form]");
      const counter = form?.querySelector("[data-feedback-character-count]");
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 320)}px`;
      textarea.style.overflowY = textarea.scrollHeight > 320 ? "auto" : "hidden";
      if (counter) counter.textContent = `${textarea.value.length} / ${textarea.maxLength}`;
      if (form) refreshFeedbackForm(form);
    }
    if (event.target.matches("[data-filter-list]")) {
      const term = event.target.value.toLowerCase().trim();
      let shown = 0;
      app.querySelectorAll(".filtered-list .document-card").forEach((card) => {
        const visible = card.textContent.toLowerCase().includes(term);
        card.hidden = !visible;
        if (visible) shown++;
      });
      const empty = app.querySelector(".filter-empty");
      if (empty) empty.hidden = shown !== 0 || !term;
    }
    if (event.target.matches("[data-global-search]")) showLiveResults(event.target.value);
    if (event.target.matches("[data-search-page]")) {
      const query = event.target.value;
      const url = href(`search?q=${encodeURIComponent(query)}`);
      history.replaceState(null, "", url);
      lastRouteHash = location.hash;
      const results = searchResults(query);
      const technologies = searchTechnologyResults(query);
      const heading = app.querySelector("[data-search-heading]");
      const count = app.querySelector("[data-search-count]");
      const countLabel = app.querySelector("[data-search-count-label]");
      const matches = app.querySelector("[data-search-matches]");
      if (heading) heading.textContent = query ? `Results for “${query}”` : "Find your next resource";
      const resultCount = results.length + technologies.length;
      if (count) count.textContent = String(resultCount);
      if (countLabel) countLabel.textContent = resultCount === 1 ? "result" : "results";
      if (matches) matches.innerHTML = searchMatchesMarkup(query);
      const title = query ? `Search “${query}” | Decode Data Engineer` : "Search | Decode Data Engineer";
      document.title = title;
      updatePageMetadata("search", ["search"], new URLSearchParams({ q: query }), title);
    }
  }

  function handleKeydown(event) {
    if (event.key === "Tab" && app.querySelector("[data-social-popup-backdrop]")) {
      const dialog = app.querySelector(".social-popup");
      const focusable = Array.from(dialog?.querySelectorAll('a[href], button:not([disabled])') || []);
      if (focusable.length) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    if (event.key === "Escape" && app.querySelector("[data-social-popup-backdrop]")) {
      closeSocialPopup();
      return;
    }
    if (event.key === "Escape") {
      const preview = app.querySelector(".technology-card.preview-open");
      if (preview) {
        preview.classList.remove("preview-open");
        preview.querySelector("[data-folder-preview-toggle]")?.setAttribute("aria-expanded", "false");
      }
    }
    if (event.key === "Escape" && searchOpen) { searchOpen = false; render(); }
    if ((event.key === "/" || (event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey))) && !/input|textarea/i.test(document.activeElement.tagName)) {
      event.preventDefault();
      searchOpen = true;
      render();
    }
    if (event.key === "Enter" && event.target.matches("[data-global-search]")) {
      const query = event.target.value.trim();
      if (query) {
        searchOpen = false;
        const nextRoute = `/search?q=${encodeURIComponent(query)}`;
        if (location.hash === `#${nextRoute}`) render();
        else location.hash = nextRoute;
      }
    }
    if (event.key === "Enter" && event.target.matches("[data-pdf-page-input]")) updatePdfPage();
  }

  function handleChange(event) {
    if (event.target.matches("[data-pdf-page-input]")) updatePdfPage();
    if (event.target.matches("[data-feedback-type]")) {
      const form = event.target.closest("[data-feedback-form]");
      if (form) refreshFeedbackForm(form);
    }
  }

  function refreshFeedbackForm(form) {
    const type = form.querySelector("[data-feedback-type]");
    const details = form.querySelector("[data-feedback-details]");
    const error = form.querySelector("[data-feedback-error]");
    const typeValid = Boolean(type?.value);
    const detailsValid = Boolean(details?.value.trim());
    if (typeValid) type.removeAttribute("aria-invalid");
    if (detailsValid) details.removeAttribute("aria-invalid");
    if (typeValid && detailsValid && error) {
      error.hidden = true;
      error.textContent = "";
    }
  }

  function handleSubmit(event) {
    const form = event.target;
    if (!form.matches("[data-feedback-form]")) return;
    event.preventDefault();
    const typeField = form.querySelector("[data-feedback-type]");
    const detailsField = form.querySelector("[data-feedback-details]");
    const error = form.querySelector("[data-feedback-error]");
    const status = form.querySelector("[data-feedback-status]");
    const type = String(typeField?.value || "");
    const details = String(detailsField?.value || "");
    const invalidType = !type;
    const invalidDetails = !details.trim();
    if (invalidType) typeField?.setAttribute("aria-invalid", "true");
    else typeField?.removeAttribute("aria-invalid");
    if (invalidDetails) detailsField?.setAttribute("aria-invalid", "true");
    else detailsField?.removeAttribute("aria-invalid");
    if (invalidType || invalidDetails) {
      if (error) {
        error.textContent = invalidType && invalidDetails
          ? "Choose a request type and enter your details."
          : invalidType ? "Choose a request type." : "Enter your feedback or request details.";
        error.hidden = false;
      }
      (invalidType ? typeField : detailsField)?.focus();
      return;
    }

    const message = [
      "Hi Ashish! 👋",
      "",
      "I have a request regarding your Decode.DataEngineer portal.",
      "",
      `📌 Request Type: ${type}`,
      "",
      "📝 Details:",
      details,
      "",
      `🌐 Portal: ${siteConfig.socialLinks?.portal || ""}`,
      "",
      "I am sharing this feedback to help improve the learning experience.",
      "",
      "Thank you! 😊"
    ].join("\n");
    const chatUrl = whatsappHref(message);
    if (!chatUrl) {
      if (error) {
        error.textContent = "WhatsApp contact details are not configured. Please try again later.";
        error.hidden = false;
      }
      console.error("WhatsApp contact details are not configured.");
      return;
    }
    window.open(chatUrl, "_blank", "noopener,noreferrer");
    if (status) status.textContent = "If WhatsApp opened, review the draft and press Send to submit your message.";
  }

  function handleArtworkError(event) {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.matches("[data-artwork-image]") || image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    image.src = "./images/technology/data-engineering.webp";
  }

  async function boot() {
    document.documentElement.dataset.theme = stored("dde-theme", "dark");
    app.innerHTML = `<div class="page-loader" role="status"><span class="loader-brand">${brandLogo()}</span><span>Preparing your learning space…</span></div>`;
    try {
      const response = await fetch(new URL("./manifest.json", location.href), { cache: "no-cache" });
      if (!response.ok) throw new Error(`Manifest request failed (${response.status})`);
      const loaded = await response.json();
      if (!loaded || !Array.isArray(loaded.technologies)) throw new Error("The resource manifest has an invalid format.");
      manifest = loaded;
      render();
    } catch (error) {
      console.error("Could not load the resource manifest:", error);
      app.innerHTML = `${header("home")}<main id="main-content" class="page-main content-wrap">${emptyState("Resources could not be loaded", "The resource manifest is missing or invalid. Run node scripts/generate-manifest.mjs and reload the page.")}</main>${footer()}${bottomNav("home")}`;
    }
    app.addEventListener("click", handleClick);
    app.addEventListener("input", handleInput);
    app.addEventListener("change", handleChange);
    app.addEventListener("submit", handleSubmit);
    app.addEventListener("error", handleArtworkError, true);
    document.addEventListener("keydown", handleKeydown);
    window.addEventListener("hashchange", () => {
      if (route().parts[0] === "document") previousAppHash = lastRouteHash;
      lastRouteHash = location.hash || href("home");
      mobileOpen = false;
      searchOpen = false;
      render();
      window.scrollTo(0, 0);
    });
    window.addEventListener("scroll", () => document.querySelector(".back-to-top")?.classList.toggle("visible", window.scrollY > 420), { passive: true });
    app.addEventListener("click", (event) => {
      const link = event.target.closest("[data-download]");
      if (link) {
        toast("Your download is starting");
        window.DDEAnalytics?.sendEvent("pdf_download", link.dataset.download || "");
      }
    });
    window.setInterval(async () => {
      if (document.visibilityState === "hidden") return;
      try {
        const url = new URL(`./manifest.json?refresh=${Date.now()}`, location.href);
        const response = await fetch(url, { cache: "no-store" });
        if (!response.ok) throw new Error(`Manifest refresh failed (${response.status})`);
        const updated = await response.json();
        if (!updated || !Array.isArray(updated.technologies)) throw new Error("The refreshed manifest has an invalid format.");
        if (updated.generatedAt && updated.generatedAt !== manifest.generatedAt) {
          manifest = updated;
          render();
        }
      } catch (error) {
        console.error("Could not refresh the resource manifest:", error);
      }
    }, 5000);
  }

  boot();
})();
