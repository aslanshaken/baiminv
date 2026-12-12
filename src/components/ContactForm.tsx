"use client";

import { FormEvent, useState } from "react";

const propertyTypes = ["Retail", "Industrial", "Flex", "Other"];

type Status = "idle" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const firstName = String(data.get("firstName") || "").trim();
    const lastName = String(data.get("lastName") || "").trim();
    const address = String(data.get("address") || "").trim();
    const size = String(data.get("size") || "").trim();
    const type = String(data.get("type") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const notes = String(data.get("notes") || "").trim();

    if (!firstName || !lastName || !address || !size || !email) {
      setStatus("error");
      return;
    }

    const subject = encodeURIComponent(`LOI request — ${address}`);
    const body = encodeURIComponent(
      [
        `Name: ${firstName} ${lastName}`,
        `Property address: ${address}`,
        `Building size (SF): ${size}`,
        `Property type: ${type}`,
        `Email: ${email}`,
        `Phone: ${phone || "—"}`,
        "",
        "Additional details:",
        notes || "—",
      ].join("\n"),
    );

    window.location.href = `mailto:info@baiminvestmentgroup.com?subject=${subject}&body=${body}`;
    setStatus("success");
    form.reset();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[6px] bg-[var(--stone)] p-4 sm:p-5 md:p-8"
      noValidate
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="First name" name="firstName" required autoComplete="given-name" />
        <Field label="Last name" name="lastName" required autoComplete="family-name" />
      </div>

      <div className="mt-4">
        <Field label="Property address" name="address" required autoComplete="street-address" />
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Field
          label="Building size (SF)"
          name="size"
          required
          placeholder="e.g. 24,000"
          inputMode="numeric"
        />
        <label className="block">
          <span className="mb-2 block text-sm text-[var(--text-muted)]">Property type</span>
          <select name="type" defaultValue="Retail" className="field">
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
      </div>

      <label className="mt-4 block">
        <span className="mb-2 block text-sm text-[var(--text-muted)]">
          Anything else? (asking price, occupancy, timing)
        </span>
        <textarea name="notes" rows={5} className="field resize-y" />
      </label>

      <button type="submit" className="btn btn-gold mt-6 w-full md:w-auto">
        Request my LOI
      </button>

      {status === "success" && (
        <p className="mt-4 text-sm text-[var(--text-muted)]" role="status">
          Your email draft is opening — send it and we typically reply within one
          business day.
        </p>
      )}
      {status === "error" && (
        <p className="mt-4 text-sm text-red-700" role="alert">
          Please complete the required fields before submitting.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  required,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
}: {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-[var(--text-muted)]">
        {label}
        {required ? " *" : ""}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        className="field"
      />
    </label>
  );
}
