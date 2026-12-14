"use client";

import { useEffect } from "react";
import { AnimatePresence, m } from "framer-motion";
import Image from "next/image";
import ContactForm from "./contactForm";
import { useLanguage } from "../language/languageProvider";
import image from "../../../public/contacts/big.jpg";

type ContactModalProps = {
    open: boolean;
    onClose: () => void;
};

export default function ContactModal({ open, onClose }: ContactModalProps) {
    const { t } = useLanguage();

    // Close on Escape and lock background scroll while the modal is open.
    useEffect(() => {
        if (!open) return;

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        document.addEventListener("keydown", onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [open, onClose]);

    return (
        <AnimatePresence>
            {open && (
                <m.div
                    role="dialog"
                    aria-modal="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onClick={onClose}
                    className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 px-[4vw] py-[4vh] backdrop-blur-sm"
                >
                    <m.div
                        initial={{ opacity: 0, scale: 0.96, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 20 }}
                        transition={{ type: "spring", stiffness: 260, damping: 26 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative flex max-h-[90vh] w-full max-w-[80vw] flex-row overflow-hidden rounded-[0.888vw] bg-white shadow-[0_8px_40px_#00000060]"
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label={t.contacts.close}
                            className="absolute right-[1.2vw] top-[1.2vh] z-10 flex h-[3vh] w-[3vh] items-center justify-center rounded-full bg-transparent text-regular-secondary leading-none text-black transition-colors"
                        >
                            &times;
                        </button>

                        <ContactForm className="flex w-[55%] flex-col gap-[1.5vh] overflow-y-auto px-[3vw] pb-[4vh]" />

                        <div className="relative w-[45%] overflow-hidden rounded-r-[0.888vw]">
                            <Image
                                src={image}
                                alt={t.home.contact_with_us.image_alt}
                                fill
                                sizes="45vw"
                                className="object-cover"
                            />
                        </div>
                    </m.div>
                </m.div>
            )}
        </AnimatePresence>
    );
}
