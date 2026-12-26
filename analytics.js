(() => {
  "use strict";

  const config = window.DDE_ANALYTICS_CONFIG || {};
  const measurementId = typeof config.ga4MeasurementId === "string" && /^G-[A-Z0-9]+$/i.test(config.ga4MeasurementId)
    ? config.ga4MeasurementId
    : "";
  let workerBaseUrl = "";

  if (typeof config.workerUrl === "string" && config.workerUrl.trim()) {
    try {
      const url = new URL(config.workerUrl.trim());
      if (url.protocol === "https:" || url.hostname === "localhost" || url.hostname === "127.0.0.1") {
        workerBaseUrl = url.href.endsWith("/") ? url.href : `${url.href}/`;
      }
    } catch (error) {
      console.warn("The community analytics Worker URL is invalid.", error);
    }
  }

  if (measurementId) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    script.onerror = () => console.warn("Google Analytics could not be loaded.");
    document.head.append(script);
  }

  function getVisitorId() {
    const key = "dde-analytics-visitor";
    try {
      const existing = localStorage.getItem(key);
      if (existing && /^[a-f0-9-]{36}$/i.test(existing)) return existing;
      const id = createVisitorId();
      localStorage.setItem(key, id);
      return id;
    } catch {
      return createVisitorId();
    }
  }

  function createVisitorId() {
    if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = bytes[6] & 15 | 64;
    bytes[8] = bytes[8] & 63 | 128;
    return [...bytes].map((value, index) => `${index === 4 || index === 6 || index === 8 || index === 10 ? "-" : ""}${value.toString(16).padStart(2, "0")}`).join("");
  }

  function sendWorkerEvent(type, resourceId = "") {
    if (!workerBaseUrl) return;

    const payload = { type, visitorId: getVisitorId() };
    if (resourceId) payload.resourceId = resourceId;
    fetch(new URL("v1/events", workerBaseUrl), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true
    }).then((response) => {
      if (!response.ok) throw new Error(`Analytics event request failed (${response.status}).`);
    }).catch((error) => console.warn("The analytics event could not be recorded.", error));
  }

  function sendEvent(type, resourceId = "") {
    if (measurementId && typeof window.gtag === "function") {
      const parameters = resourceId ? { resource_id: resourceId } : {};
      window.gtag("event", type, parameters);
    }
    sendWorkerEvent(type, resourceId);
  }

  function trackPageView(page, parts, resourceId = "") {
    const safeParts = Array.isArray(parts) ? parts.map((part) => encodeURIComponent(String(part))) : [];
    const routePath = page === "home" ? "/home" : `/${[page, ...safeParts.slice(1)].join("/")}`;
    if (measurementId && typeof window.gtag === "function") {
      window.gtag("event", "page_view", {
        page_title: `${page === "home" ? "Home" : page.charAt(0).toUpperCase() + page.slice(1)} | Decode Data Engineer`,
        page_location: `${location.origin}${location.pathname}#${routePath}`,
        page_path: `${location.pathname}#${routePath}`
      });
    }
    sendWorkerEvent("page_view");
    if (page === "document" && resourceId) sendEvent("pdf_open", resourceId);
  }

  async function getStats() {
    if (!measurementId || !workerBaseUrl) {
      throw new Error("Configure both the GA4 Measurement ID and Cloudflare Worker URL to load live statistics.");
    }
    const response = await fetch(new URL("v1/stats", workerBaseUrl), {
      headers: { Accept: "application/json" }
    });
    let payload;
    try {
      payload = await response.json();
    } catch {
      throw new Error("The analytics service returned an invalid response.");
    }
    if (!response.ok) throw new Error(payload.error || "Live statistics are currently unavailable.");
    const requiredNumbers = ["totalVisitors", "totalPageViews", "totalPdfDownloads", "visitorsToday", "visitorsThisMonth", "downloadsThisMonth", "totalLearningResources"];
    const validResources = Array.isArray(payload.topResources)
      && payload.topResources.length <= 5
      && payload.topResources.every((resource) => typeof resource.resourceId === "string"
        && Number.isSafeInteger(resource.downloads) && resource.downloads > 0);
    const validChart = Array.isArray(payload.chart)
      && payload.chart.length === 30
      && payload.chart.every((day) => /^\d{4}-\d{2}-\d{2}$/.test(day.date)
        && ["dailyVisitors", "monthlyVisitors", "cumulativeDownloads"].every((key) => Number.isSafeInteger(day[key]) && day[key] >= 0));
    if (!requiredNumbers.every((key) => Number.isSafeInteger(payload[key]) && payload[key] >= 0)
      || !validResources || !validChart) {
      throw new Error("The analytics service returned incomplete statistics.");
    }
    return payload;
  }

  window.DDEAnalytics = Object.freeze({
    configured: Boolean(measurementId && workerBaseUrl),
    getStats,
    sendEvent,
    trackPageView
  });
})();
