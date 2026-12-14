"use client";

import Image from "next/image";
import { useLanguage } from "../language/languageProvider";
import hero from "../../../public/mobile/slider.png";

/**
 * Static full-screen hero shown INSTEAD of the animated <Slider /> on touch
 * phones/tablets (`mobile:` variant). The desktop slider is hidden there.
 * The page-level sr-only <h1> stays the single h1, so the visible title is a <p>.
 */
export default function MobileHero() {
    const { t } = useLanguage();

    return (
        <section className="relative hidden h-[100svh] w-full overflow-hidden mobile:block">
            <Image
                src={hero}
                alt=""
                fill
                priority
                sizes="1024px"
                className="object-cover"
            />

            <div className="relative z-10 flex h-full flex-col px-[6vw] pt-[16vh]">
                <p className="font-alumni text-[11vw] font-extrabold leading-[0.95] text-white">
                    {t.home.hero.title}
                </p>
                <p className="mt-[2.5vh] w-[80vw] font-roboto text-[3.8vw] font-normal leading-[1.45] text-white">
                    {t.home.hero.description}
                </p>
            </div>

            <div className="absolute bottom-0 left-0 h-[3.5vh] w-full bg-red" />
        </section>
    );
}
