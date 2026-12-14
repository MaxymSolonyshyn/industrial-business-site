import { describe, it, expect } from "vitest";
import { validateContact, escapeHtml, CONTACT_LIMITS, CONTACT_FIELDS } from "./contact";

const valid = {
    name: "Mario Rossi",
    email: "mario@example.com",
    phone: "+39 333 1234567",
    message: "I would like a quote.",
    consent: true,
};

describe("validateContact", () => {
    it("accepts a valid payload and trims whitespace", () => {
        const r = validateContact({ ...valid, name: "  Mario Rossi  " });
        expect(r.ok).toBe(true);
        if (r.ok) expect(r.data.name).toBe("Mario Rossi");
    });

    it("rejects non-object input", () => {
        expect(validateContact(null).ok).toBe(false);
        expect(validateContact("x").ok).toBe(false);
        expect(validateContact(123).ok).toBe(false);
        expect(validateContact(undefined).ok).toBe(false);
    });

    it("flags each empty / whitespace-only field as required", () => {
        for (const field of CONTACT_FIELDS) {
            const r = validateContact({ ...valid, [field]: "   " });
            expect(r.ok).toBe(false);
            if (!r.ok) {
                expect(r.field).toBe(field);
                expect(r.code).toBe("required");
            }
        }
    });

    it("rejects a non-string field", () => {
        const r = validateContact({ ...valid, phone: 12345 });
        expect(r.ok).toBe(false);
        if (!r.ok) expect(r.code).toBe("required");
    });

    it("rejects over-length fields", () => {
        const r = validateContact({ ...valid, name: "a".repeat(CONTACT_LIMITS.name + 1) });
        expect(r.ok).toBe(false);
        if (!r.ok) {
            expect(r.field).toBe("name");
            expect(r.code).toBe("too_long");
        }
    });

    it("rejects a malformed email", () => {
        for (const bad of ["not-an-email", "a@b", "a b@c.com", "@c.com", "a@.com"]) {
            const r = validateContact({ ...valid, email: bad });
            expect(r.ok).toBe(false);
            if (!r.ok) {
                expect(r.field).toBe("email");
                expect(r.code).toBe("invalid");
            }
        }
    });

    it("rejects a payload without consent", () => {
        const withoutConsent = { ...valid, consent: undefined };
        expect(validateContact(withoutConsent)).toEqual({ ok: false, field: "consent", code: "required" });
    });

    it("rejects consent that is false or not a boolean", () => {
        for (const consent of [false, "true", 1]) {
            expect(validateContact({ ...valid, consent })).toEqual({ ok: false, field: "consent", code: "required" });
        }
    });

    it("accepts consent true", () => {
        expect(validateContact({ ...valid, consent: true }).ok).toBe(true);
    });
});

describe("escapeHtml", () => {
    it("escapes every HTML-significant character", () => {
        expect(escapeHtml(`<script>alert("x")&'`)).toBe(
            "&lt;script&gt;alert(&quot;x&quot;)&amp;&#39;"
        );
    });

    it("leaves safe text untouched", () => {
        expect(escapeHtml("Mario Rossi 123")).toBe("Mario Rossi 123");
    });

    it("neutralizes an HTML-injection attempt", () => {
        const out = escapeHtml("<img src=x onerror=alert(1)>");
        expect(out).not.toContain("<");
        expect(out).not.toContain(">");
    });
});
