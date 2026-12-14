"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/language/languageProvider";
import { AnimatePresence, m } from "framer-motion";
import Image from "next/image";

import image1 from "../../../../public/home/service_card_gallery/1.jpg";
import image2 from "../../../../public/home/service_card_gallery/2.jpg";
import image3 from "../../../../public/home/service_card_gallery/3.jpg";
import image4 from "../../../../public/home/service_card_gallery/4.jpg";
import image5 from "../../../../public/home/service_card_gallery/5.jpg";
import image6 from "../../../../public/home/service_card_gallery/6.jpg";
import background from "../../../../public/home/service_card_gallery/background.svg";

export default function ServicesClient({
                                           initialActive = 0,
                                       }: {
    initialActive?: number;
}) {
    const { t } = useLanguage();
    const router = useRouter();

    const services = [
        {
            title: t.services.service_1.title,
            description: t.services.service_1.description,
            image: image1,
        },
        {
            title: t.services.service_2.title,
            description: t.services.service_2.description,
            image: image2,
        },
        {
            title: t.services.service_3.title,
            description: t.services.service_3.description,
            image: image3,
        },
        {
            title: t.services.service_4.title,
            description: t.services.service_4.description,
            image: image4,
        },
        {
            title: t.services.service_5.title,
            description: t.services.service_5.description,
            image: image5,
        },
        {
            title: t.services.service_6.title,
            description: t.services.service_6.description,
            image: image6,
        },
    ];

    const clamp = (index: number) =>
        Number.isNaN(index) || index < 0 || index >= services.length
            ? 0
            : index;

    const [active, setActiveState] = useState(clamp(initialActive));
    const [isFirstRender, setIsFirstRender] = useState(true);

    const safeActive = clamp(active);

    const setActive = (index: number) => {
        setIsFirstRender(false);
        setActiveState(index);

        router.replace(`?active=${index}`, {
            scroll: false,
        });
    };

    const go = (index: number) =>
        setActive((index + services.length) % services.length);

    return (
        <div className="relative overflow-x-clip bg-white">
            {/* Single accessible <h1>; the visible rotated title is a styled <p>,
                shown only on desktop (the mobile header bar carries the page name). */}
            <h1 className="sr-only">{t.services.title}</h1>
            <m.p
                initial={{ opacity: 0, y: -150 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 20,
                    duration: 5,
                }}
                className="side-menu absolute left-[9vw] top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap text-[20vh] mobile:hidden"
            >
                {t.services.title}
            </m.p>

            {/* Desktop / tablet (>= md): red side title, title list + active card. */}
            <div className="relative flex min-h-screen flex-row overflow-x-clip mobile:hidden">
            <div className="w-[18vw] shrink-0 bg-red" />

            <div className="relative flex flex-1 flex-row items-start justify-between px-[6vw] pb-[10vh] pt-[17vh]">
                <div className="z-10 flex w-[32vw] shrink-0 flex-col gap-[2vh]">
                    {services.map((item, index) => (
                        <button
                            key={index}
                            type="button"
                            onClick={() => setActive(index)}
                            className={`regular-header w-fit text-left duration-600 border-none border-b-[0.222vh] hover:border-black ${
                                safeActive === index
                                    ? "py-[1.5vh]"
                                    : "z-10 text-regular-secondary font-medium"
                            }`}
                        >
                            {item.title}
                        </button>
                    ))}
                </div>

                <div className="relative z-10 ml-[4vw] flex w-[33vw] min-w-0 flex-col gap-[3vh]">
                    <AnimatePresence mode="wait">
                        <m.div
                            key={safeActive}
                            initial={isFirstRender ? false : { x: 500, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: 500, opacity: 0 }}
                            transition={{
                                duration: 0.25,
                                ease: "easeInOut",
                            }}
                            className="flex min-w-0 flex-col gap-[3vh]"
                        >
                            <div className="relative max-h-[40vh] min-h-[22vh] w-full shrink-0 overflow-hidden rounded-[0.888vw] shadow-[0_4px_8px_#00000040]">
                                <Image
                                    src={services[safeActive].image}
                                    alt={services[safeActive].title}
                                    fill
                                    sizes="33vw"
                                    className="object-cover"
                                />
                            </div>

                            <p className="regular-text hyphens-auto wrap-break-word font-normal">
                                {services[safeActive].description}
                            </p>
                        </m.div>
                    </AnimatePresence>
                </div>

                <div className="pointer-events-none absolute left-0 bottom-0 translate-y-[12%] h-[60%] w-[40vw]">
                    <Image
                        src={background}
                        alt=""
                        fill
                        priority
                        sizes="40vw"
                        className="object-cover"
                        style={{
                            clipPath: "inset(0% 0% 12% 0%)",
                        }}
                    />
                </div>
            </div>
            </div>

            {/* Mobile (< md): one item at a time with numbered pagination. All items are
                stacked in one grid cell so the block is always as tall as the LONGEST item —
                switching only crossfades, the page never jumps and the text shows in full. */}
            <div className="hidden min-h-[100dvh] flex-col mobile:flex">

                <div className="grid">
                    {services.map((item, i) => (
                        <div
                            key={i}
                            aria-hidden={safeActive !== i}
                            className={`col-start-1 row-start-1 flex flex-col transition-opacity duration-300 ${
                                safeActive === i ? "opacity-100" : "pointer-events-none opacity-0"
                            }`}
                        >
                            <div className="relative mt-[11vh] h-[30vh] w-full overflow-hidden bg-black/5">
                                {safeActive === i && (
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        priority
                                        sizes="1024px"
                                        className="object-cover"
                                    />
                                )}
                            </div>

                            <div className="flex flex-col gap-[2vh] px-[6vw] pt-[3vh]">
                                <h2 className="regular-header text-[9vw]">{item.title}</h2>
                                <p className="regular-text font-normal text-[4.5vw]">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-auto px-[6vw] py-[5vh]">
                    <div className="flex items-center justify-between rounded-[2vw] border-[0.2vh] border-black px-[4vw] py-[1.5vh]">
                        <button
                            type="button"
                            onClick={() => go(safeActive - 1)}
                            aria-label={t.home.slides.aria_prev}
                            className="shrink-0 text-black"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-[5vw]">
                                <path d="M15 6l-6 6 6 6" />
                            </svg>
                        </button>

                        <div className="flex flex-row items-center gap-[3.5vw]">
                            {services.map((_, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    onClick={() => setActive(i)}
                                    aria-current={safeActive === i}
                                    className={`font-roboto text-[5vw] leading-none transition-colors ${
                                        safeActive === i ? "font-bold text-black" : "font-normal text-black/35"
                                    }`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={() => go(safeActive + 1)}
                            aria-label={t.home.slides.aria_next}
                            className="shrink-0 text-black"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-[5vw]">
                                <path d="M9 6l6 6-6 6" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}