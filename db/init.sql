CREATE TABLE IF NOT EXISTS people (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS people_set_updated_at ON people;
CREATE TRIGGER people_set_updated_at
BEFORE UPDATE ON people
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();

INSERT INTO people (full_name, email)
VALUES
  ('Elif Yilmaz', 'elif.yilmaz@example.com'),
  ('Can Demir', 'can.demir@example.com')
ON CONFLICT (email) DO NOTHING;
