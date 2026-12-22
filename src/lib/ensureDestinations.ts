import pool from "@/lib/db";

let ready: Promise<void> | null = null;

export function ensureDestinationsSchema() {
  ready ??= pool
    .query(`
      ALTER TABLE destinations ADD COLUMN IF NOT EXISTS circuit TEXT;

      UPDATE destinations
      SET circuit = CASE
        WHEN lower(name) LIKE '%zanzibar%'
          OR lower(name) LIKE '%pemba%'
          OR lower(name) LIKE '%mafia%'
          OR lower(name) LIKE '%bagamoyo%' THEN 'swahili-beaches'
        WHEN lower(name) LIKE '%udzungwa%'
          OR lower(name) LIKE '%usambara%'
          OR lower(name) LIKE '%uluguru%' THEN 'eastern-arc'
        WHEN lower(name) LIKE '%kitulo%'
          OR lower(name) LIKE '%rungwe%'
          OR lower(name) LIKE '%nyasa%' THEN 'southern-highlands'
        WHEN lower(name) LIKE '%katavi%'
          OR lower(name) LIKE '%mahale%'
          OR lower(name) LIKE '%gombe%' THEN 'western'
        WHEN lower(name) LIKE '%ruaha%'
          OR lower(name) LIKE '%selous%'
          OR lower(name) LIKE '%nyerere%'
          OR lower(name) LIKE '%mikumi%' THEN 'southern'
        ELSE 'northern'
      END
      WHERE circuit IS NULL OR btrim(circuit) = '';

      ALTER TABLE destinations ALTER COLUMN circuit SET DEFAULT 'northern';
      ALTER TABLE destinations ALTER COLUMN circuit SET NOT NULL;
    `)
    .then(() => undefined)
    .catch((error) => {
      ready = null;
      throw error;
    });

  return ready;
}
