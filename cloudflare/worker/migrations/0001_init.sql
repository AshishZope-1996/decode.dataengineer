CREATE TABLE daily_metrics (
  day TEXT PRIMARY KEY,
  unique_visitors INTEGER NOT NULL DEFAULT 0,
  page_views INTEGER NOT NULL DEFAULT 0,
  pdf_opens INTEGER NOT NULL DEFAULT 0,
  pdf_downloads INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE daily_visitor_keys (
  day TEXT NOT NULL,
  visitor_hash TEXT NOT NULL,
  PRIMARY KEY (day, visitor_hash)
) WITHOUT ROWID;

CREATE TABLE monthly_visitor_keys (
  month TEXT NOT NULL,
  visitor_hash TEXT NOT NULL,
  first_seen_day TEXT NOT NULL,
  PRIMARY KEY (month, visitor_hash)
) WITHOUT ROWID;

CREATE TABLE resource_downloads (
  document_id TEXT PRIMARY KEY,
  downloads INTEGER NOT NULL DEFAULT 0,
  last_download_day TEXT NOT NULL
);

CREATE TABLE rate_limits (
  ip_hash TEXT NOT NULL,
  window_start INTEGER NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (ip_hash, window_start)
) WITHOUT ROWID;

CREATE INDEX daily_metrics_day_idx ON daily_metrics(day);
CREATE INDEX daily_visitor_keys_day_idx ON daily_visitor_keys(day);
CREATE INDEX monthly_visitor_keys_month_idx ON monthly_visitor_keys(month, first_seen_day);
