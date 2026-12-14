"use client";

import Image from "next/image";
import { useLanguage } from "../language/languageProvider";
import image from "../../../public/home/our_mission/1.svg";

export default function OurMission() {
    const { t } = useLanguage();

    return (
        <div className="relative w-full overflow-hidden bg-white px-[5.25vw] pb-[4vh]">
            <h2 className="regular-header mobile:border-b-[0.222vh] mobile:border-black mobile:pb-[1.5vh] mobile:text-[9.75vw]">
                {t.home.our_mission.title}
            </h2>

            {/* Desktop / tablet: lead + four pillars + closing paragraph. */}
            <div className="regular-text mt-[1.5vh] w-[44%] font-normal mobile:hidden">
                <p className="pb-2.5">{t.home.our_mission.text_1}</p>

                {[
                    t.home.our_mission.argument_1,
                    t.home.our_mission.argument_2,
                    t.home.our_mission.argument_3,
                    t.home.our_mission.argument_4,
                ].map((argument, index) => (
                    <div key={index} className="flex flex-row items-start text-current">
                        <span className="w-[1.5vw] text-center">•</span>
                        <span className="flex-1">
                            <strong className="block font-semibold">{argument.lead}</strong>
                            {argument.text}
                        </span>
                    </div>
                ))}

                <p className="pt-2.5">{t.home.our_mission.text_2}</p>
            </div>

            {/* Mobile: single condensed mission paragraph. */}
            <p className="regular-text hidden font-normal mobile:mt-[3vh] mobile:block mobile:text-[4.5vw] mobile:leading-[2.6vh]">
                {t.home.our_mission.mobile_text}
            </p>

            <Image
                src={image}
                alt={t.home.our_mission.image_alt}
                className="absolute top-[12.5vh] left-[48vw] z-10 h-auto max-h-[71.666vh] w-[45vw] max-w-[45vw] mobile:static mobile:ml-auto mobile:block mobile:max-h-none mobile:w-[72vw] mobile:max-w-none"
            />
        </div>
    );
}