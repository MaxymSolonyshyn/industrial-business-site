"use client";

import { useState } from "react";
import { useLanguage } from "../language/languageProvider";
import LocaleLink from "../language/localeLink";
import { CONTACT_LIMITS, emailRegex } from "@/lib/contact";

const EMPTY = { name: "", email: "", phone: "", message: "" };

const inputClass =
    "rounded-[0.222vw] shadow-[inset_0_0_4px_rgba(0,0,0,0.3)] bg-white px-[0.6vw] py-[0.8vh] text-small-text transition-all outline-none hover:bg-[#ececec] focus:ring-1 focus:ring-black focus:bg-[#ececec] mobile:rounded-[1.5vw] mobile:px-[3vw] mobile:py-[1.4vh] mobile:text-[3.8vw]";

type ContactFormProps = {
    /** Layout classes for the <form> element — the wrapper (home section / modal) owns sizing. */
    className?: string;
    /** Heading text; defaults to the home "Contact with us" title. */
    title?: string;
    /** Extra classes appended to the heading (e.g. a mobile underline). */
    titleClassName?: string;
};

export default function ContactForm({ className = "", title, titleClassName = "" }: ContactFormProps) {
    const { t } = useLanguage();

    const [form, setForm] = useState(EMPTY);
    const [consent, setConsent] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const status = t.home.contact_with_us;

    const handleSubmit = async (e?: React.FormEvent) => {
        e?.preventDefault();

        setError("");
        setSuccess("");

        if (
            !form.name.trim() ||
            !form.email.trim() ||
            !form.phone.trim() ||
            !form.message.trim()
        ) {
            setError(status.error_required);
            return;
        }

        if (!emailRegex.test(form.email)) {
            setError(status.error_email);
            return;
        }

        if (!consent) {
            setError(status.error_consent);
            return;
        }

        try {
            setLoading(true);

            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...form, consent }),
            });

            if (!res.ok) {
                setError(res.status === 429 ? status.error_rate_limit : status.error_generic);
                return;
            }

            setSuccess(status.success);
            setForm(EMPTY);
            setConsent(false);
        } catch {
            setError(status.error_generic);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className={className}>
            <h2 className={`regular-header pt-[3vh] pb-[2vh] ${titleClassName}`}>
                {title ?? t.home.contact_with_us.title}
            </h2>

            <label className="flex flex-col gap-[0.8vh]">
                <span className="regular-text font-medium mobile:text-[4.4vw]">
                    {t.home.contact_with_us.text_1}
                </span>
                <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    type="text"
                    maxLength={CONTACT_LIMITS.name}
                    className={`w-[70%] mobile:w-full ${inputClass}`}
                />
            </label>

            <label className="flex flex-col gap-[0.8vh]">
                <span className="regular-text font-medium mobile:text-[4.4vw]">
                    {t.home.contact_with_us.text_2}
                </span>
                <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    type="email"
                    maxLength={CONTACT_LIMITS.email}
                    className={`w-[70%] mobile:w-full ${inputClass}`}
                />
            </label>

            <label className="flex flex-col gap-[0.8vh]">
                <span className="regular-text font-medium mobile:text-[4.4vw]">
                    {t.home.contact_with_us.text_3}
                </span>
                <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    type="tel"
                    maxLength={CONTACT_LIMITS.phone}
                    className={`w-[70%] mobile:w-full ${inputClass}`}
                />
            </label>

            <label className="flex flex-col gap-[0.8vh]">
                <span className="regular-text font-medium mobile:text-[4.4vw]">
                    {t.home.contact_with_us.text_4}
                </span>
                <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={6}
                    maxLength={CONTACT_LIMITS.message}
                    className={`w-full resize-none ${inputClass}`}
                />
            </label>

            <label className="flex flex-row items-center gap-[0.6vw] cursor-pointer">
                <input
                    type="checkbox"
                    name="consent"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="h-[1.6vh] w-[1.6vh] shrink-0 accent-red cursor-pointer mobile:h-[2.2vh] mobile:w-[2.2vh]"
                />
                <span className="text-small-text mobile:text-[3.2vw]">
                    {status.consent_before}
                    <LocaleLink
                        href="/privacy"
                        className="underline transition-opacity hover:opacity-70"
                    >
                        {status.consent_link}
                    </LocaleLink>
                </span>
            </label>

            <div className="flex flex-row items-center mobile:flex-col mobile:items-stretch mobile:gap-[1.5vh]">
                <button type="submit" disabled={loading} aria-busy={loading} className="slide-button w-fit mobile:w-full mobile:py-[1.8vh] mobile:text-[4.5vw]">
                    {loading ? status.sending : status.button}
                </button>

                <div className="h-[1vh] flex items-center ml-[1vw] mobile:ml-0 mobile:min-h-[3vh] mobile:justify-center mobile:text-center">
                    {error && (
                        <p role="alert" className="text-red text-nav-btn transition-all mobile:text-[3.8vw]">
                            {error}
                        </p>
                    )}

                    {success && (
                        <p role="status" className="text-green-600 text-nav-btn transition-all mobile:text-[3.8vw]">
                            {success}
                        </p>
                    )}
                </div>
            </div>
        </form>
    );
}
