const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
  "Cache-Control": "no-store"
};
const BOT_USER_AGENT = /bot|crawler|spider|slurp|headless|preview|monitor|uptime/i;
const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
const GA4_API_URL = "https://analyticsdata.googleapis.com/v1beta/properties";
const encoder = new TextEncoder();
let cachedGoogleToken = null;
let cachedManifest = null;
let cachedManifestAt = 0;
let cachedStats = null;
let cachedStatsUntil = 0;

function jsonResponse(body, status, corsHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...JSON_HEADERS, ...corsHeaders }
  });
}

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

function siteConfiguration(env) {
  if (!env.SITE_URL || !env.ANALYTICS_SALT) throw new Error("Worker setup is incomplete.");
  const siteUrl = new URL(env.SITE_URL);
  if (siteUrl.protocol !== "https:") throw new Error("The site URL must use HTTPS.");
  return { siteUrl, origin: siteUrl.origin };
}

function dateInTimeZone(timeZone, date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function daysBefore(isoDate, days) {
  const date = new Date(`${isoDate}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() - days);
  return date.toISOString().slice(0, 10);
}

function base64Url(value) {
  const bytes = typeof value === "string" ? encoder.encode(value) : new Uint8Array(value);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function decodePrivateKey(pem) {
  const encoded = pem.replace(/-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s/g, "");
  const binary = atob(encoded);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

async function getGoogleAccessToken(env) {
  if (cachedGoogleToken && cachedGoogleToken.expiresAt > Date.now() + 60_000) {
    return cachedGoogleToken.value;
  }
  if (!env.GA4_SERVICE_ACCOUNT_JSON) throw new Error("GA4 reporting credentials are not configured.");

  const account = JSON.parse(env.GA4_SERVICE_ACCOUNT_JSON);
  if (!account.client_email || !account.private_key) throw new Error("GA4 reporting credentials are invalid.");
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64Url(JSON.stringify({
    iss: account.client_email,
    scope: "https://www.googleapis.com/auth/analytics.readonly",
    aud: GOOGLE_TOKEN_URL,
    iat: now,
    exp: now + 3600
  }));
  const unsignedToken = `${header}.${claims}`;
  const signingKey = await crypto.subtle.importKey(
    "pkcs8",
    decodePrivateKey(account.private_key),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", signingKey, encoder.encode(unsignedToken));
  const assertion = `${unsignedToken}.${base64Url(signature)}`;
  const response = await fetch(GOOGLE_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion
    })
  });
  if (!response.ok) throw new Error("Google Analytics authentication failed.");
  const token = await response.json();
  if (!token.access_token || !Number.isFinite(token.expires_in)) throw new Error("Google Analytics returned an invalid token.");
  cachedGoogleToken = { value: token.access_token, expiresAt: Date.now() + token.expires_in * 1000 };
  return cachedGoogleToken.value;
}

async function ga4Metric(env, accessToken, metric, startDate, endDate) {
  const propertyId = String(env.GA4_PROPERTY_ID || "");
  if (!/^\d+$/.test(propertyId)) throw new Error("GA4 property ID is not configured.");
  const response = await fetch(`${GA4_API_URL}/${propertyId}:runReport`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${accessToken}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      dateRanges: [{ startDate, endDate }],
      metrics: [{ name: metric }],
      limit: "1"
    })
  });
  if (!response.ok) throw new Error("Google Analytics reporting is unavailable.");
  const report = await response.json();
  if (!Array.isArray(report.rows)) throw new Error("Google Analytics returned an invalid report.");
  if (report.rows.length === 0) return 0;
  const rawValue = report.rows[0].metricValues?.[0]?.value;
  if (typeof rawValue !== "string" && typeof rawValue !== "number") {
    throw new Error("Google Analytics returned an incomplete metric.");
  }
  const value = Number(rawValue);
  if (!Number.isSafeInteger(value) || value < 0) throw new Error("Google Analytics returned an invalid metric.");
  return value;
}

async function getManifest(siteUrl) {
  if (cachedManifest && Date.now() - cachedManifestAt < 5 * 60_000) return cachedManifest;
  const manifestUrl = new URL("manifest.json", siteUrl.href.endsWith("/") ? siteUrl : `${siteUrl.href}/`);
  const response = await fetch(manifestUrl, { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error("The public resource manifest is unavailable.");
  const manifest = await response.json();
  if (!manifest || !Array.isArray(manifest.technologies)) throw new Error("The public resource manifest is invalid.");
  const documents = new Map();
  for (const technology of manifest.technologies) {
    if (!Array.isArray(technology.documents)) continue;
    for (const document of technology.documents) {
      if (typeof document.id === "string") {
        documents.set(document.id, { id: document.id, title: document.title, technology: technology.name });
      }
    }
  }
  cachedManifest = { documents };
  cachedManifestAt = Date.now();
  return cachedManifest;
}

async function hash(value) {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function allowRequest(request, env, limit) {
  const minute = Math.floor(Date.now() / 60_000);
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const ipHash = await hash(`${env.ANALYTICS_SALT}:${ip}`);
  const row = await env.DB.prepare(`
    INSERT INTO rate_limits (ip_hash, window_start, request_count)
    VALUES (?, ?, 1)
    ON CONFLICT (ip_hash, window_start)
    DO UPDATE SET request_count = request_count + 1
    RETURNING request_count
  `).bind(ipHash, minute).first();
  return Number(row?.request_count) <= limit;
}

async function recordEvent(env, event, visitorHash, day) {
  const month = day.slice(0, 7);
  const dailyVisitor = await env.DB.prepare(
    "INSERT OR IGNORE INTO daily_visitor_keys (day, visitor_hash) VALUES (?, ?)"
  ).bind(day, visitorHash).run();
  await env.DB.prepare(
    "INSERT OR IGNORE INTO monthly_visitor_keys (month, visitor_hash, first_seen_day) VALUES (?, ?, ?)"
  ).bind(month, visitorHash, day).run();

  const increments = {
    page_view: "page_views",
    pdf_open: "pdf_opens",
    pdf_download: "pdf_downloads"
  };
  const column = increments[event.type];
  const uniqueIncrement = event.type === "page_view" && dailyVisitor.meta.changes === 1 ? 1 : 0;
  const fieldIncrement = column ? 1 : 0;
  await env.DB.prepare(`
    INSERT INTO daily_metrics (day, unique_visitors, page_views, pdf_opens, pdf_downloads)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT (day) DO UPDATE SET
      unique_visitors = unique_visitors + excluded.unique_visitors,
      page_views = page_views + excluded.page_views,
      pdf_opens = pdf_opens + excluded.pdf_opens,
      pdf_downloads = pdf_downloads + excluded.pdf_downloads
  `).bind(
    day,
    uniqueIncrement,
    event.type === "page_view" ? fieldIncrement : 0,
    event.type === "pdf_open" ? fieldIncrement : 0,
    event.type === "pdf_download" ? fieldIncrement : 0
  ).run();

  if (event.type === "pdf_download") {
    await env.DB.prepare(`
      INSERT INTO resource_downloads (document_id, downloads, last_download_day)
      VALUES (?, 1, ?)
      ON CONFLICT (document_id) DO UPDATE SET
        downloads = downloads + 1,
        last_download_day = excluded.last_download_day
    `).bind(event.resourceId, day).run();
  }
}

async function getChart(env, startDay) {
  const result = await env.DB.prepare(`
    WITH RECURSIVE calendar(day, offset) AS (
      SELECT ?, 0
      UNION ALL
      SELECT date(day, '+1 day'), offset + 1 FROM calendar WHERE offset < 29
    )
    SELECT
      calendar.day AS date,
      COALESCE(daily_metrics.unique_visitors, 0) AS dailyVisitors,
      (
        SELECT COUNT(*) FROM monthly_visitor_keys
        WHERE month = substr(calendar.day, 1, 7) AND first_seen_day <= calendar.day
      ) AS monthlyVisitors,
      (
        SELECT COALESCE(SUM(pdf_downloads), 0) FROM daily_metrics WHERE day <= calendar.day
      ) AS cumulativeDownloads
    FROM calendar
    LEFT JOIN daily_metrics ON daily_metrics.day = calendar.day
    ORDER BY calendar.day
  `).bind(startDay).all();
  return result.results.map((row) => ({
    date: row.date,
    dailyVisitors: Number(row.dailyVisitors),
    monthlyVisitors: Number(row.monthlyVisitors),
    cumulativeDownloads: Number(row.cumulativeDownloads)
  }));
}

async function buildStats(env) {
  if (!env.GA4_PROPERTY_ID || !env.GA4_SERVICE_ACCOUNT_JSON) {
    throw new Error("GA4 reporting is not configured.");
  }
  const { siteUrl } = siteConfiguration(env);
  const manifest = await getManifest(siteUrl);
  const timeZone = env.GA4_TIME_ZONE || "UTC";
  const today = dateInTimeZone(timeZone);
  const monthStart = `${today.slice(0, 7)}-01`;
  const startDay = daysBefore(today, 29);
  const token = await getGoogleAccessToken(env);
  const [totalVisitors, totalPageViews, visitorsToday, visitorsThisMonth, metrics, downloads, top, chart] = await Promise.all([
    ga4Metric(env, token, "totalUsers", "2015-08-14", today),
    ga4Metric(env, token, "screenPageViews", "2015-08-14", today),
    ga4Metric(env, token, "activeUsers", today, today),
    ga4Metric(env, token, "activeUsers", monthStart, today),
    env.DB.prepare("SELECT COALESCE(SUM(pdf_downloads), 0) AS total FROM daily_metrics").first(),
    env.DB.prepare("SELECT COALESCE(SUM(pdf_downloads), 0) AS total FROM daily_metrics WHERE day >= ?").bind(monthStart).first(),
    env.DB.prepare("SELECT document_id, downloads FROM resource_downloads ORDER BY downloads DESC, document_id ASC LIMIT 5").all(),
    getChart(env, startDay)
  ]);
  return {
    totalVisitors,
    totalPageViews,
    totalPdfDownloads: Number(metrics.total),
    visitorsToday,
    visitorsThisMonth,
    downloadsThisMonth: Number(downloads.total),
    totalLearningResources: manifest.documents.size,
    topResources: top.results
      .filter((row) => manifest.documents.has(row.document_id))
      .map((row) => ({ resourceId: row.document_id, downloads: Number(row.downloads) })),
    chart
  };
}

async function handleEvent(request, env, headers) {
  if (!request.headers.get("Content-Type")?.toLowerCase().startsWith("application/json")) {
    return jsonResponse({ error: "Send an application/json event." }, 415, headers);
  }
  const declaredLength = Number(request.headers.get("Content-Length") || 0);
  if (declaredLength > 2048) return jsonResponse({ error: "Event payload is too large." }, 413, headers);
  const userAgent = request.headers.get("User-Agent") || "";
  if (!userAgent || BOT_USER_AGENT.test(userAgent)) return new Response(null, { status: 204, headers });
  if (!await allowRequest(request, env, 90)) return jsonResponse({ error: "Too many analytics events." }, 429, headers);

  let event;
  const body = await request.text();
  if (body.length > 2048) return jsonResponse({ error: "Event payload is too large." }, 413, headers);
  try {
    event = JSON.parse(body);
  } catch {
    return jsonResponse({ error: "The event payload is invalid JSON." }, 400, headers);
  }
  if (!event || !["page_view", "pdf_open", "pdf_download"].includes(event.type)) {
    return jsonResponse({ error: "The event type is not supported." }, 400, headers);
  }
  if (typeof event.visitorId !== "string" || event.visitorId.length < 20 || event.visitorId.length > 100) {
    return jsonResponse({ error: "A valid anonymous visitor token is required." }, 400, headers);
  }

  if (event.type !== "page_view") {
    if (typeof event.resourceId !== "string" || event.resourceId.length > 180) {
      return jsonResponse({ error: "A valid resource ID is required." }, 400, headers);
    }
    const { siteUrl } = siteConfiguration(env);
    const manifest = await getManifest(siteUrl);
    if (!manifest.documents.has(event.resourceId)) {
      return jsonResponse({ error: "The resource is not in the published manifest." }, 404, headers);
    }
  }

  const visitorHash = await hash(`${env.ANALYTICS_SALT}:${event.visitorId}`);
  const day = dateInTimeZone(env.GA4_TIME_ZONE || "UTC");
  await recordEvent(env, event, visitorHash, day);
  cachedStats = null;
  return jsonResponse({ accepted: true }, 202, headers);
}

async function handleStats(env, headers) {
  if (cachedStats && cachedStatsUntil > Date.now()) {
    return jsonResponse(cachedStats, 200, { ...headers, "Cache-Control": "public, max-age=300" });
  }
  const stats = await buildStats(env);
  cachedStats = stats;
  cachedStatsUntil = Date.now() + 5 * 60_000;
  return jsonResponse(stats, 200, { ...headers, "Cache-Control": "public, max-age=300" });
}

export default {
  async fetch(request, env) {
    let configured;
    try {
      configured = siteConfiguration(env);
    } catch {
      return jsonResponse({ error: "Analytics service setup is incomplete." }, 503);
    }
    const origin = request.headers.get("Origin");
    if (!origin || origin !== configured.origin) {
      return jsonResponse({ error: "Origin is not allowed." }, 403);
    }
    const headers = corsHeaders(origin);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    const url = new URL(request.url);

    try {
      if (url.pathname === "/v1/events" && request.method === "POST") {
        return await handleEvent(request, env, headers);
      }
      if (url.pathname === "/v1/stats" && request.method === "GET") {
        if (!await allowRequest(request, env, 30)) return jsonResponse({ error: "Too many statistics requests." }, 429, headers);
        return await handleStats(env);
      }
      return jsonResponse({ error: "Not found." }, 404, headers);
    } catch {
      return jsonResponse({ error: "Live community statistics are temporarily unavailable." }, 503, headers);
    }
  },

  async scheduled(_controller, env) {
    const today = dateInTimeZone(env.GA4_TIME_ZONE || "UTC");
    const monthStart = `${today.slice(0, 7)}-01`;
    const monthDate = new Date(`${monthStart}T00:00:00.000Z`);
    monthDate.setUTCMonth(monthDate.getUTCMonth() - 13);
    const monthCutoff = monthDate.toISOString().slice(0, 7);
    const dailyCutoff = daysBefore(today, 400);
    const minuteCutoff = Math.floor(Date.now() / 60_000) - 120;
    await Promise.all([
      env.DB.prepare("DELETE FROM daily_visitor_keys WHERE day < ?").bind(dailyCutoff).run(),
      env.DB.prepare("DELETE FROM monthly_visitor_keys WHERE month < ?").bind(monthCutoff).run(),
      env.DB.prepare("DELETE FROM rate_limits WHERE window_start < ?").bind(minuteCutoff).run()
    ]);
  }
};
