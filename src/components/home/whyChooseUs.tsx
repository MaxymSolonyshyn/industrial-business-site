"use client";

import { useLanguage } from "../language/languageProvider";
import WhyChooseUsCard from "@/components/home/whyChooseUsCard";
import image1 from "../../../public/home/why_choose_us/1.svg";
import image2 from "../../../public/home/why_choose_us/2.svg";
import image3 from "../../../public/home/why_choose_us/3.svg";

export default function WhyChooseUs() {
    const { t } = useLanguage();

    return (
        <div className="relative w-full overflow-hidden bg-white px-[5.25vw] pb-[2vw] mobile:pb-[6vw]">
            <h2 className="regular-header mobile:border-b-[0.222vh] mobile:border-black mobile:pb-[1.5vh] mobile:text-[9.75vw]">
                {t.home.why_choose_us.title}
            </h2>

            <div className="mt-[3vh] flex flex-row justify-between px-[3vw] gap-[2vw] mobile:mt-[4vh] mobile:flex-col mobile:items-center mobile:gap-[4vh] mobile:px-0">

                <WhyChooseUsCard
                    title_1={t.home.why_choose_us.argument_1.title_1}
                    title_2={t.home.why_choose_us.argument_1.title_2}
                    text={t.home.why_choose_us.argument_1.description}
                    image={image1}
                />

                <WhyChooseUsCard
                    title_1={t.home.why_choose_us.argument_2.title_1}
                    title_2={t.home.why_choose_us.argument_2.title_2}
                    text={t.home.why_choose_us.argument_2.description}
                    image={image2}
                />

                <WhyChooseUsCard
                    title_1={t.home.why_choose_us.argument_3.title_1}
                    title_2={t.home.why_choose_us.argument_3.title_2}
                    text={t.home.why_choose_us.argument_3.description}
                    image={image3}
                />

            </div>
        </div>
    );
}