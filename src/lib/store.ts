import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getDatabase } from "@/lib/database";

export type Preregistration = {
  firstName: string;
  lastName: string;
  age: string;
  phone: string;
  email: string;
  school: string;
  levelOfStudy: string;
  country: string;
  mlhCodeOfConduct: true;
  mlhShareInfo: true;
  mlhEmails: boolean;
  submittedAt: string;
};

/** Re-submitting an email updates its entry while preserving its creation time. */
export async function savePreregistration(entry: Preregistration) {
  // First priority: Cloudflare D1 database (serverless SQLite on the edge)
  try {
    const { env } = await getCloudflareContext({ async: true });
    const cfEnv = env as unknown as { DB?: D1Database };
    if (cfEnv?.DB) {
      console.log("Saving pre-registration to D1 for:", entry.email);
      await cfEnv.DB.prepare(
        `INSERT INTO preregistrations
           (email, first_name, last_name, age, phone, school, level_of_study, country,
            mlh_code_of_conduct, mlh_share_info, mlh_emails, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT (email) DO UPDATE SET
           first_name = excluded.first_name,
           last_name = excluded.last_name,
           age = excluded.age,
           phone = excluded.phone,
           school = excluded.school,
           level_of_study = excluded.level_of_study,
           country = excluded.country,
           mlh_code_of_conduct = excluded.mlh_code_of_conduct,
           mlh_share_info = excluded.mlh_share_info,
           mlh_emails = excluded.mlh_emails,
           updated_at = excluded.updated_at`,
      )
        .bind(
          entry.email,
          entry.firstName,
          entry.lastName,
          Number(entry.age),
          entry.phone,
          entry.school,
          entry.levelOfStudy,
          entry.country,
          entry.mlhCodeOfConduct ? 1 : 0,
          entry.mlhShareInfo ? 1 : 0,
          entry.mlhEmails ? 1 : 0,
          entry.submittedAt,
          entry.submittedAt,
        )
        .run();
      console.log("Successfully saved pre-registration to D1!");
      return;
    }
  } catch (d1Error) {
    console.error("D1 attempt failed:", d1Error);
  }

  // Second priority / Fallback: PostgreSQL (via Hyperdrive or DATABASE_URL)
  await getDatabase().query(
    `INSERT INTO makeathon9.preregistrations
       (email, first_name, last_name, age, phone, school, level_of_study, country,
        mlh_code_of_conduct, mlh_share_info, mlh_emails, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $12)
     ON CONFLICT (email) DO UPDATE SET
       first_name = EXCLUDED.first_name,
       last_name = EXCLUDED.last_name,
       age = EXCLUDED.age,
       phone = EXCLUDED.phone,
       school = EXCLUDED.school,
       level_of_study = EXCLUDED.level_of_study,
       country = EXCLUDED.country,
       mlh_code_of_conduct = EXCLUDED.mlh_code_of_conduct,
       mlh_share_info = EXCLUDED.mlh_share_info,
       mlh_emails = EXCLUDED.mlh_emails,
       updated_at = EXCLUDED.updated_at`,
    [
      entry.email,
      entry.firstName,
      entry.lastName,
      Number(entry.age),
      entry.phone,
      entry.school,
      entry.levelOfStudy,
      entry.country,
      entry.mlhCodeOfConduct,
      entry.mlhShareInfo,
      entry.mlhEmails,
      entry.submittedAt,
    ],
  );
}
