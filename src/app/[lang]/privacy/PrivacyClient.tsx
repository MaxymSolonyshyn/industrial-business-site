"use client";

import { useLanguage } from "@/components/language/languageProvider";

const SECTIONS = [
    "controller",
    "data_collected",
    "purpose",
    "legal_basis",
    "retention",
    "sharing",
    "cookies",
    "automated",
    "rights",
    "contact",
] as const;

export default function PrivacyClient() {
    const { t } = useLanguage();
    const p = t.privacy;

    return (
        <div className="min-h-screen w-full bg-white px-[6vw] pt-[16vh] pb-[10vh] mobile:pt-[13vh] mobile:pb-[6vh]">
            <div className="flex w-[62vw] flex-col gap-[3vh] mobile:w-full mobile:gap-[2.5vh]">
                <div className="h-[0.8vh] w-[7vw] bg-red mobile:h-[0.6vh] mobile:w-[16vw]" />

                <h1 className="regular-header mobile:text-[9.75vw]">{p.title}</h1>
                <p className="font-roboto text-small-text text-gray leading-none mobile:mt-[0.5vh] mobile:text-[4.2vw]">
                    {p.last_updated}
                </p>

                <p className="regular-text mobile:text-[4.5vw]">{p.intro}</p>

                {SECTIONS.map((key) => (
                    <section key={key} className="flex flex-col gap-[1vh]">
                        <h2 className="font-roboto font-semibold text-regular-text text-black leading-none mobile:text-[5.5vw]">
                            {p[key].title}
                        </h2>
                        <p className="regular-text mobile:text-[4.5vw]">{p[key].text}</p>
                    </section>
                ))}
            </div>
        </div>
    );
}
