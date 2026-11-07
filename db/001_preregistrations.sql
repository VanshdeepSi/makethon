-- Makeathon 9.0 pre-registrations. Kept in its own schema: this database is shared.
CREATE SCHEMA IF NOT EXISTS makeathon9;

CREATE TABLE IF NOT EXISTS makeathon9.preregistrations (
  id                  bigserial PRIMARY KEY,
  email               text NOT NULL UNIQUE,
  first_name          text NOT NULL,
  last_name           text NOT NULL,
  age                 smallint NOT NULL CHECK (age BETWEEN 13 AND 100),
  phone               text NOT NULL,
  school              text NOT NULL,
  level_of_study      text NOT NULL,
  country             text NOT NULL,
  mlh_code_of_conduct boolean NOT NULL,
  mlh_share_info      boolean NOT NULL,
  mlh_emails          boolean NOT NULL,
  created_at          timestamptz NOT NULL DEFAULT now(),
  updated_at          timestamptz NOT NULL DEFAULT now()
);
