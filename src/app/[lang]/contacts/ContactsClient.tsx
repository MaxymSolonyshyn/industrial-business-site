"use client";

import { useState } from "react";
import { useLanguage } from "@/components/language/languageProvider";
import { m } from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";
import image from "../../../../public/contacts/small.jpg";
import ContactModal from "@/components/contacts/contactModal";
import ContactForm from "@/components/contacts/contactForm";

const Map = dynamic(() => import("@/components/contacts/map"), {
    ssr: false,
});

export default function ContactsClient() {
    const { t } = useLanguage();
    const [formOpen, setFormOpen] = useState(false);

    // Address / phone / email rows — shared by the desktop and mobile layouts.
    // The mobile: sizes only take effect on the (mobile-only) stacked block.
    const contactRows = (
        <>
            <div className="flex flex-col gap-[1vh]">
                <h2 className="regular-header mobile:text-[9.75vw]">{t.contacts.address.title}</h2>
                <p className="regular-text font-normal mobile:text-[4.56vw]">{t.contacts.address.value}</p>
            </div>

            <div className="flex flex-col gap-[1vh]">
                <h2 className="regular-header mobile:text-[9.75vw]">{t.contacts.phone.title}</h2>
                <p className="regular-text font-normal mobile:text-[4.56vw]">{t.contacts.phone.value}</p>
            </div>

            <div className="flex flex-col gap-[1vh]">
                <h2 className="regular-header mobile:text-[9.75vw]">{t.contacts.email.title}</h2>
                <p className="regular-text font-normal mobile:text-[4.56vw]">{t.contacts.email.value}</p>
            </div>
        </>
    );

    return (
        <div className="relative overflow-x-clip bg-white">
            {/* Single accessible <h1>; the visible rotated title is a styled <p>,
                shown only on desktop (the mobile header bar carries the page name). */}
            <h1 className="sr-only">{t.contacts.title}</h1>
            <m.p
                initial={{ opacity: 0, y: -150 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 20, duration: 5 }}
                className="side-menu absolute left-[9vw] top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap text-[20vh] mobile:hidden"
            >
                {t.contacts.title}
            </m.p>

            {/* Desktop / tablet (>= md): red side title, address + map row, form-teaser card. */}
            <div className="relative flex min-h-screen flex-row overflow-x-hidden mobile:hidden">
                <div className="w-[18vw] shrink-0 bg-red" />

                <div className="flex w-full flex-col gap-[4vw] px-[6vw] pt-[17vh] pb-[6vh]">
                    <div className="flex w-full items-start justify-between gap-[5vw]">
                        <div className="flex flex-col gap-[5vh]">{contactRows}</div>

                        <div className="relative isolate w-[46vw] h-[45.4vh] shrink-0 rounded-[0.888vw]">
                            <Map />
                        </div>
                    </div>

                    <div className="flex min-h-[23vh] w-full flex-row rounded-[0.888vw] bg-white shadow-[0_0_12px_#00000030]">
                        <div className="flex flex-1 flex-col px-[5vh] py-[2vw]">
                            <h2 className="regular-header">{t.contacts.button_description}</h2>
                            <button
                                type="button"
                                onClick={() => setFormOpen(true)}
                                className="regular-text bg-red mt-auto w-fit cursor-pointer text-center text-white rounded-[0.222vw] px-[1.5vw] py-[0.5vh]"
                            >
                                {t.contacts.button_text}
                            </button>
                        </div>

                        <div className="relative h-full w-[40%] overflow-hidden rounded-r-[0.888vw]">
                            <Image src={image} alt={t.contacts.image_alt} fill priority sizes="30vw" className="object-cover" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile (< md): stacked — map, contact info, then the form inline in a card. */}
            <div className="hidden flex-col gap-[3vh] px-[6vw] pt-[11vh] pb-[4vh] mobile:flex">

                <div className="relative isolate mx-[-6vw] h-[32vh] overflow-hidden">
                    <Map />
                </div>

                <div className="flex flex-col gap-[2vh]">{contactRows}</div>

                <div className="rounded-[2vw] bg-white p-[5vw] shadow-[0_0_12px_#00000030]">
                    <ContactForm
                        title={t.contacts.button_description}
                        titleClassName="mobile:text-[7.33vw] mobile:pt-0 mobile:pb-[0.5vh]"
                        className="flex flex-col gap-[1.8vh]"
                    />
                </div>
            </div>

            <ContactModal open={formOpen} onClose={() => setFormOpen(false)} />
        </div>
    );
}
