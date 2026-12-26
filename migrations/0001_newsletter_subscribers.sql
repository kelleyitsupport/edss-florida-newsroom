CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  region TEXT DEFAULT 'All Florida',
  source TEXT DEFAULT 'newsroom',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
