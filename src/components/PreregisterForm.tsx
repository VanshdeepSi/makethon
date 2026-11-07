"use client";

import { useActionState, useId } from "react";
import { preregister, type FormState } from "@/app/actions";
import countries from "@/data/countries.json";
import { ages, levelsOfStudy, mlhDisclaimer, mlhLinks } from "@/config/registration";
import { SchoolPicker } from "./SchoolPicker";

const initial: FormState = { status: "idle" };

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <p id={`${id}-error`} className="error">
          {error}
        </p>
      )}
    </div>
  );
}

const aria = (id: string, error?: string) => ({
  id,
  name: id,
  "aria-invalid": !!error,
  "aria-describedby": error ? `${id}-error` : undefined,
});

export function PreregisterForm() {
  const [state, action, pending] = useActionState(preregister, initial);
  const e = state.errors ?? {};
  const statusId = useId();

  if (state.status === "success") {
    return (
      <div className="success" role="status">
        <p className="success-title">You are on the list.</p>
        <p>{state.message ?? "We will email you when applications open."}</p>
      </div>
    );
  }

  return (
    <form action={action} className="form" noValidate aria-describedby={statusId}>
      <div className="grid-2">
        <Field id="firstName" label="First name" error={e.firstName}>
          <input {...aria("firstName", e.firstName)} autoComplete="given-name" required />
        </Field>
        <Field id="lastName" label="Last name" error={e.lastName}>
          <input {...aria("lastName", e.lastName)} autoComplete="family-name" required />
        </Field>
        <Field id="email" label="Email" error={e.email}>
          <input {...aria("email", e.email)} type="email" autoComplete="email" required />
        </Field>
        <Field id="phone" label="Phone number" error={e.phone}>
          <input
            {...aria("phone", e.phone)}
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            required
          />
        </Field>
        <Field id="age" label="Age" error={e.age}>
          <select {...aria("age", e.age)} defaultValue="" required>
            <option value="" disabled>
              Select
            </option>
            {ages.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </Field>
        <Field id="country" label="Country of residence" error={e.country}>
          <select {...aria("country", e.country)} defaultValue="India" required>
            {countries.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
      </div>

      <SchoolPicker error={e.school} />

      <Field id="levelOfStudy" label="Level of study" error={e.levelOfStudy}>
        <select {...aria("levelOfStudy", e.levelOfStudy)} defaultValue="" required>
          <option value="" disabled>
            Select
          </option>
          {levelsOfStudy.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </Field>

      {/* Honeypot for bots, hidden from people and assistive tech. */}
      <div aria-hidden="true" className="hp">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset className="mlh">
        <legend>MLH partnership</legend>
        <p className="hint">{mlhDisclaimer}</p>

        <label className="check">
          <input type="checkbox" name="mlhCodeOfConduct" required aria-invalid={!!e.mlhCodeOfConduct} />
          <span>
            I have read and agree to the{" "}
            <a href={mlhLinks.codeOfConduct} target="_blank" rel="noreferrer">
              MLH Code of Conduct
            </a>
            .
          </span>
        </label>
        {e.mlhCodeOfConduct && <p className="error">{e.mlhCodeOfConduct}</p>}

        <label className="check">
          <input type="checkbox" name="mlhShareInfo" required aria-invalid={!!e.mlhShareInfo} />
          <span>
            I authorize you to share my application/registration information with Major League
            Hacking for event administration, ranking, and administration (including the creation
            of linked accounts on MLH and DEV (dev.to)) in line with the{" "}
            <a href={mlhLinks.privacyPolicy} target="_blank" rel="noreferrer">
              MLH Privacy Policy
            </a>
            . I further agree to the terms of both the{" "}
            <a href={mlhLinks.contestTerms} target="_blank" rel="noreferrer">
              MLH Contest Terms and Conditions
            </a>{" "}
            and the MLH Privacy Policy.
          </span>
        </label>
        {e.mlhShareInfo && <p className="error">{e.mlhShareInfo}</p>}

        <label className="check">
          <input type="checkbox" name="mlhEmails" />
          <span>
            I authorize MLH + DEV to send me occasional emails about relevant events, career
            opportunities, and community announcements.
          </span>
        </label>
      </fieldset>

      <div className="form-foot">
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "Saving..." : "Pre-register"}
        </button>
        <p id={statusId} role="status" className={state.status === "error" ? "error" : "hint"}>
          {state.status === "error" ? state.message : "We only use this to tell you when applications open."}
        </p>
      </div>
    </form>
  );
}
