-- ─────────────────────────────────────────────────────────────────
-- Table RSVP — Anton & Maya — 01/08/2026
-- À exécuter dans : Supabase > SQL Editor
-- ─────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS rsvp_responses (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name        TEXT        NOT NULL,
  attendance_mairie  TEXT      NOT NULL DEFAULT '',
  attendance_domaine TEXT      NOT NULL DEFAULT '',
  dietary          TEXT[]      NOT NULL DEFAULT '{}',
  dietary_other    TEXT        NOT NULL DEFAULT '',
  staying_overnight TEXT       NOT NULL DEFAULT '',
  message          TEXT        NOT NULL DEFAULT '',
  submitted_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index pour faciliter le tri par date
CREATE INDEX IF NOT EXISTS rsvp_submitted_at_idx ON rsvp_responses (submitted_at DESC);

-- ─── Row Level Security ───────────────────────────────────────────
ALTER TABLE rsvp_responses ENABLE ROW LEVEL SECURITY;

-- Politique : tout le monde peut INSERT (invités anonymes)
CREATE POLICY "Allow public insert"
  ON rsvp_responses
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Politique : seuls les utilisateurs authentifiés (vous) peuvent lire
CREATE POLICY "Allow authenticated read"
  ON rsvp_responses
  FOR SELECT
  TO authenticated
  USING (true);

-- ─── Vue pratique pour l'organisateur ────────────────────────────
CREATE OR REPLACE VIEW rsvp_summary AS
SELECT
  full_name,
  attendance_mairie,
  attendance_domaine,
  array_to_string(dietary, ', ') AS dietary_str,
  dietary_other,
  staying_overnight,
  message,
  submitted_at::DATE AS date
FROM rsvp_responses
ORDER BY submitted_at DESC;
RemSeule règle :
PAS DE BLANC