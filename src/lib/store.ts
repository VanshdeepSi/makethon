import "server-only";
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
