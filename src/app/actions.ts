"use server";

import countries from "@/data/countries.json";
import schools from "@/data/schools.json";
import { ages, levelsOfStudy } from "@/config/registration";
import { savePreregistration } from "@/lib/store";

export type FormState = {
  status: "idle" | "error" | "success";
  message?: string;
  errors?: Partial<Record<string, string>>;
};

const schoolSet = new Set<string>(schools);
const countrySet = new Set<string>(countries);
const levelSet = new Set<string>(levelsOfStudy);
const ageSet = new Set<string>(ages);

function text(form: FormData, key: string, max = 120) {
  const v = form.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function preregister(
  _prev: FormState,
  form: FormData,
): Promise<FormState> {
  // Honeypot: real visitors never see or fill this field.
  if (text(form, "website")) return { status: "success" };

  const data = {
    firstName: text(form, "firstName", 60),
    lastName: text(form, "lastName", 60),
    age: text(form, "age", 3),
    phone: text(form, "phone", 20),
    email: text(form, "email", 254).toLowerCase(),
    school: text(form, "school", 200),
    levelOfStudy: text(form, "levelOfStudy", 100),
    country: text(form, "country", 100),
  };

  const errors: Record<string, string> = {};
  if (!data.firstName) errors.firstName = "Enter your first name.";
  if (!data.lastName) errors.lastName = "Enter your last name.";
  if (!ageSet.has(data.age)) errors.age = "Choose your age.";
  if (!/^\+?[0-9 ()-]{7,20}$/.test(data.phone))
    errors.phone = "Enter a valid phone number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Enter a valid email address.";
  if (!schoolSet.has(data.school))
    errors.school = "Pick your school from the list.";
  if (!levelSet.has(data.levelOfStudy))
    errors.levelOfStudy = "Choose your level of study.";
  if (!countrySet.has(data.country)) errors.country = "Choose your country.";
  if (form.get("mlhCodeOfConduct") !== "on")
    errors.mlhCodeOfConduct = "You must agree to the MLH Code of Conduct.";
  if (form.get("mlhShareInfo") !== "on")
    errors.mlhShareInfo = "You must agree to share your information with MLH.";

  if (Object.keys(errors).length) {
    return { status: "error", message: "Please fix the highlighted fields.", errors };
  }

  try {
    await savePreregistration({
      ...data,
      mlhCodeOfConduct: true,
      mlhShareInfo: true,
      mlhEmails: form.get("mlhEmails") === "on",
      submittedAt: new Date().toISOString(),
    });
  } catch {
    // Driver errors can include connection details or submitted personal data.
    console.error("Pre-registration could not be saved to PostgreSQL");
    return {
      status: "error",
      message: "We could not save your details. Please try again in a minute.",
    };
  }

  return {
    status: "success",
    message: `Thanks, ${data.firstName}. We will email ${data.email} when applications open.`,
  };
}
