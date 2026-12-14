// Shared contact-form rules — imported by BOTH the client form and the API route
// so validation stays identical on both sides. The server is the authoritative
// trust boundary; client checks are UX-only and can be bypassed.

export const CONTACT_LIMITS = {
    name: 100,
    email: 254,
    phone: 40,
    message: 5000,
} as const;

export type ContactField = keyof typeof CONTACT_LIMITS;

export const CONTACT_FIELDS: ContactField[] = ["name", "email", "phone", "message"];

export type ContactPayload = Record<ContactField, string>;

// Intentionally permissive — matches the client input[type=email] expectation.
export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ValidationResult =
    | { ok: true; data: ContactPayload }
    | { ok: false; field: ContactField | "consent"; code: "required" | "too_long" | "invalid" };

/** Authoritative validation. Rejects non-strings, empties, over-length, bad email, missing consent. */
export function validateContact(input: unknown): ValidationResult {
    if (typeof input !== "object" || input === null) {
        return { ok: false, field: "name", code: "required" };
    }

    const record = input as Record<string, unknown>;
    const data = {} as ContactPayload;

    for (const field of CONTACT_FIELDS) {
        const value = record[field];

        if (typeof value !== "string" || value.trim() === "") {
            return { ok: false, field, code: "required" };
        }

        const trimmed = value.trim();

        if (trimmed.length > CONTACT_LIMITS[field]) {
            return { ok: false, field, code: "too_long" };
        }

        data[field] = trimmed;
    }

    if (!emailRegex.test(data.email)) {
        return { ok: false, field: "email", code: "invalid" };
    }

    // Only a real boolean counts, so the privacy consent cannot be skipped by calling the API directly.
    if (record.consent !== true) {
        return { ok: false, field: "consent", code: "required" };
    }

    return { ok: true, data };
}

/** Escape a value before inserting it into email HTML — prevents HTML injection. */
export function escapeHtml(value: string): string {
    return value.replace(/[&<>"']/g, (char) => {
        switch (char) {
            case "&":
                return "&amp;";
            case "<":
                return "&lt;";
            case ">":
                return "&gt;";
            case '"':
                return "&quot;";
            default:
                return "&#39;";
        }
    });
}
