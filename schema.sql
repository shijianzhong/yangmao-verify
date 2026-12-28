CREATE TABLE IF NOT EXISTS leads(
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 title TEXT NOT NULL, category TEXT NOT NULL, source_url TEXT NOT NULL,
 free_content TEXT NOT NULL DEFAULT '', eligibility TEXT NOT NULL DEFAULT '',
 deadline TEXT, steps TEXT NOT NULL DEFAULT '', notes TEXT NOT NULL DEFAULT '',
 submitter TEXT NOT NULL DEFAULT '匿名', needs_card INTEGER NOT NULL DEFAULT 0,
 created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS votes(
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 lead_id INTEGER NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
 voter TEXT NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('feasible','invalid','risk')),
 created_at TEXT NOT NULL DEFAULT (datetime('now')),
 UNIQUE(lead_id,voter));
CREATE TABLE IF NOT EXISTS comments(
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 lead_id INTEGER NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
 nickname TEXT NOT NULL DEFAULT '匿名', result TEXT NOT NULL DEFAULT '',
 body TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS idx_votes_lead ON votes(lead_id);
CREATE INDEX IF NOT EXISTS idx_comments_lead ON comments(lead_id);
