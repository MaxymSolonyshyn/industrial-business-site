"use client";

import {useCallback, useEffect, useMemo, useState} from "react";
import {AnimatePresence, m, Variants} from "framer-motion";
import {useLanguage} from "@/components/language/languageProvider";
import image from "../../../public/arrow_circle_white.svg";
import arrowIcon from "../../../public/arrow.svg";
import image1 from "../../../public/home/slide_gallery/1.png";
import image2 from "../../../public/home/slide_gallery/2.png";
import image3 from "../../../public/home/slide_gallery/3.png";
import image4 from "../../../public/home/slide_gallery/4.png";
import Image from "next/image";
import LocaleLink from "@/components/language/localeLink";

const positions = [
    "-20vw",
    "0vw",
    "1.875vw",
    "3.75vw",
    "86.55vw",
    "120vw"
];

const mainVariants: Variants = {
    enter: (direction: number) => ({
        x: direction > 0 ? "-100%" : "100%",
        opacity: 0,
    }),

    center: {
        x: 0,
        opacity: 1,
        transition: {
            type: "spring",
            stiffness: 220,
            damping: 30,
        },
    },

    exit: (direction: number) => ({
        x: direction > 0 ? "100%" : "-100%",
        opacity: 0,
        transition: {
            type: "spring",
            stiffness: 220,
            damping: 30,
        },
    }),
};

export default function Slider() {
    const { t } = useLanguage();
    const [page, setPage] = useState(0);
    const [items, setItems] = useState([0,1,2,3,4,5]);
    const [direction, setDirection] = useState(1);

    const slides = useMemo(() => [
        { id: 1, titleF: t.home.slides.slide_1.title_1, titleS: t.home.slides.slide_1.title_2, text: t.home.slides.slide_1.description, buttonT: t.home.slides.slide_1.button, url:"/products_and_solutions?active=2", image: image1},
        { id: 2, titleF: t.home.slides.slide_2.title_1, titleS: t.home.slides.slide_2.title_2, text: t.home.slides.slide_2.description, buttonT: t.home.slides.slide_2.button, url:"/services?active=2", image: image2},
        { id: 3, titleF: t.home.slides.slide_3.title_1, titleS: t.home.slides.slide_3.title_2, text: t.home.slides.slide_3.description, buttonT: t.home.slides.slide_3.button, url:"/products_and_solutions", image: image3},
        { id: 4, titleF: t.home.slides.slide_4.title_1, titleS: t.home.slides.slide_4.title_2, text: t.home.slides.slide_4.description, buttonT: t.home.slides.slide_4.button, url:"/contacts", image: image4}
    ], [t]);

    const slideIndex =
        ((page % slides.length) + slides.length) % slides.length;

    const prev = useCallback(() => {
        setItems((prev) => {
            const copy = [...prev];
            const first = copy.shift();
            copy.push(first!);
            return copy;
        });
    }, []);

    const next = useCallback(() => {
        setItems((prev) => {
            const copy = [...prev];
            const last = copy.pop();
            copy.unshift(last!);
            return copy;
        });
    }, []);

    const paginate = useCallback((dir: number) => {
        setDirection(dir);
        if (dir === -1) {
            prev();
        } else {
            next();
        }
        setPage((prev) => prev + dir);
    }, [prev, next]);

    // Autoplay: advance every 7s. `page` in deps resets the timer after any
    // navigation (manual or auto), so the user gets a full interval after clicking.
    useEffect(() => {
        // The desktop slider is hidden on mobile (mobile:hidden). Skip the autoplay
        // timer — and the spring re-animation each tick triggers — for an element
        // nobody can see; it only burns the mobile main thread. Matches the media
        // query behind the `mobile` Tailwind variant.
        if (
            typeof window !== "undefined" &&
            window.matchMedia("(max-width: 1024px) and (pointer: coarse)").matches
        ) {
            return;
        }

        const interval = setInterval(() => {
            paginate(1);
        }, 7000);

        return () => clearInterval(interval);
    }, [page, paginate]);

    return (
        <div className="relative w-full h-screen bg-gray overflow-hidden mobile:hidden">
            {/* Both the exiting and entering slide are absolutely positioned and animate
                simultaneously (AnimatePresence sync mode), so one slide pushes the other
                off-screen instead of revealing the gray background between them. */}
            <AnimatePresence custom={direction}>
                <m.div
                    key={page}
                    custom={direction}
                    variants={mainVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0"
                >
                    <Image
                        src={slides[slideIndex].image}
                        alt={slides[slideIndex].titleF}
                        fill
                        priority
                        sizes="(max-width: 1024px) 1px, 100vw"
                        className="object-cover brightness-75"
                    />

                    <div className="relative z-10 pt-[33.111vh] pl-[5.75vw]">

                        <m.p
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="slide-header leading-[4vh]"
                        >
                            {slides[slideIndex].titleF}
                        </m.p>

                        <m.p
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="slide-header"
                        >
                            {slides[slideIndex].titleS}
                        </m.p>

                        <m.p
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="slide-text mt-[2.5vh] w-[60vw]"
                        >
                            {slides[slideIndex].text}
                        </m.p>

                        <LocaleLink href={slides[slideIndex].url}>
                            <m.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5 }}
                                className="slide-button mt-[7vh] inline-block"
                            >
                                <div className="flex flex-row items-center gap-[0.5vw]">
                                    {slides[slideIndex].buttonT}
                                    <Image
                                        src={image}
                                        alt=""
                                    />
                                </div>
                            </m.div>
                        </LocaleLink>
                    </div>
                </m.div>
            </AnimatePresence>

            <div className="absolute w-full mt-[12.425vh] z-20 flex flex-col items-center">

                <div className="w-full px-[5.75vw] flex relative">
                    <div className="relative h-[2vh] overflow-visible">

                        <AnimatePresence>
                            {items.map((item, i) => {
                                const isActive = i === 4 || i === 5;

                                return (
                                    <m.div
                                        key={item}
                                        initial={false}
                                        animate={{
                                            x: positions[i],
                                            scale: isActive ? 1.2 : 1,
                                        }}
                                        exit={{
                                            x: positions[i + 1] ?? positions[i],
                                            opacity: 0,
                                        }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 220,
                                            damping: 30,

                                        }}
                                        className="absolute top-0 w-[1.25vw]"
                                    >
                                        <m.img
                                            src={isActive ? "/circle_active.svg" : "/circle_unused.svg"}
                                            alt=""
                                            animate={{
                                                opacity: i === 0 || i === items.length - 1 ? 0 : 1,
                                            }}
                                            transition={{ duration: 1 }}
                                            className={isActive ? "w-[1.042vw]" : "w-full h-full"}
                                        />
                                    </m.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>
                </div>

                <div className="w-full px-[5.85vw] flex justify-between items-center">
                    <button
                        onClick={() => paginate(-1)}
                        className="w-[0.625vw] mt-[1.555vh] "
                    >
                        <Image src={arrowIcon} alt={t.home.slides.aria_prev} className="w-full h-auto"/>
                    </button>

                    <button
                        onClick={() => paginate(1)}
                        className="w-[0.625vw] h-[3vh] mt-[1.555vh] rotate-180"
                    >
                        <Image src={arrowIcon} alt={t.home.slides.aria_next} className="w-full h-auto"/>
                    </button>
                </div>
            </div>

            <div className="absolute w-full h-[3.5vh] mt-[96.5vh] bg-red">
                <p className="logo-text text-[13vh] flex translate-y-[-8.5vh] translate-x-[55vw]">INDUSTRIAL CO.</p>
            </div>
        </div>
    );
}
