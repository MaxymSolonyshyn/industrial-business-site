"use client";

import { useLanguage } from "@/components/language/languageProvider";
import { m } from "framer-motion";
import Image from "next/image";

import image1 from "../../../../public/about/1.png";
import image2 from "../../../../public/about/2.png";

export default function AboutClient() {
    const { t } = useLanguage();

    return (
        <div className="relative overflow-x-clip bg-white">
            {/* Single accessible <h1>; the visible rotated title is a styled <p>,
                shown only on desktop (the mobile header bar carries the page name). */}
            <h1 className="sr-only">{t.about.title}</h1>
            <m.p
                initial={{ opacity: 0, y: -150 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 20,
                    duration: 5
                }}
                className="side-menu absolute left-[9vw] top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap text-[20vh] mobile:hidden"
            >
                {t.about.title}
            </m.p>

            {/* Desktop / tablet (>= md): red side title, text column, overlapping images. */}
            <div className="relative flex min-h-screen flex-row overflow-hidden mobile:hidden">
                <div className="w-[18vw] bg-red" />

                <div className="relative flex w-auto flex-row pl-[6vw] pt-[17vh]">
                    <div className="regular-text flex h-auto w-[33.69vw] min-w-0 flex-col gap-[2.5vh] pb-[2vh] font-normal">
                        <h2 className="regular-header">
                            {t.about.description_title}
                        </h2>

                        <p>{t.about.description_1}</p>
                        <p>{t.about.description_2}</p>
                        <p>{t.about.description_3}</p>
                        <p>{t.about.description_4}</p>
                    </div>

                    <Image
                        src={image1}
                        alt={t.about.image_alt_1}
                        className="absolute ml-[41.5vw] h-auto w-[27.76vw]"
                    />

                    <Image
                        src={image2}
                        alt={t.about.image_alt_2}
                        className="absolute bottom-0 left-[43.75vw] h-auto w-[37.76vw] translate-y-[20%]"
                        style={{
                            clipPath: "inset(0% 0% 18.5% 0%)",
                        }}
                    />
                </div>
            </div>

            {/* Mobile (< md): full-width photo on top, then the "Industrial Co." text block. */}
            <div className="hidden flex-col mobile:flex">

                {/* Fixed-height box crops the top ~20% (object-bottom anchors the image to the
                    bottom); the slight scale trims the rounded corners + shadow baked into 1.png. */}
                <div className="relative mt-[11vh] h-[83vw] overflow-hidden">
                    <Image
                        src={image1}
                        alt={t.about.image_alt_1}
                        fill
                        priority
                        sizes="1024px"
                        className="origin-bottom scale-[1.08] object-cover object-bottom"
                    />
                </div>

                <div className="flex flex-col gap-[2.5vh] px-[6vw] pt-[3vh] pb-[6vh]">
                    <h2 className="regular-header text-[9.75vw]">{t.about.description_title}</h2>

                    <p className="regular-text font-normal text-[5vw]">{t.about.description_1}</p>
                    <p className="regular-text font-normal text-[5vw]">{t.about.description_2}</p>
                    <p className="regular-text font-normal text-[5vw]">{t.about.description_3}</p>
                    <p className="regular-text font-normal text-[5vw]">{t.about.description_4}</p>
                </div>
            </div>
        </div>
    );
}
