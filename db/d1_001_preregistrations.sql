-- Makeathon 9.0 pre-registrations for Cloudflare D1 (SQLite)
CREATE TABLE IF NOT EXISTS preregistrations (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  email               TEXT NOT NULL UNIQUE,
  first_name          TEXT NOT NULL,
  last_name           TEXT NOT NULL,
  age                 INTEGER NOT NULL CHECK (age BETWEEN 13 AND 100),
  phone               TEXT NOT NULL,
  school              TEXT NOT NULL,
  level_of_study      TEXT NOT NULL,
  country             TEXT NOT NULL,
  mlh_code_of_conduct INTEGER NOT NULL,
  mlh_share_info      INTEGER NOT NULL,
  mlh_emails          INTEGER NOT NULL,
  created_at          TEXT NOT NULL DEFAULT (CURRENT_TIMESTAMP),
  updated_at          TEXT NOT NULL DEFAULT (CURRENT_TIMESTAMP)
);

CREATE INDEX IF NOT EXISTS idx_preregistrations_email ON preregistrations(email);

