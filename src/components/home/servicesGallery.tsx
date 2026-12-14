"use client";

import LocaleLink from "../language/localeLink";
import { useLanguage } from "../language/languageProvider";
import ServiceCard from "./serviceCard";
import image1 from "../../../public/home/service_card_gallery/1.jpg";
import image2 from "../../../public/home/service_card_gallery/2.jpg";
import image3 from "../../../public/home/service_card_gallery/3.jpg";
import image4 from "../../../public/home/service_card_gallery/4.jpg";
import image5 from "../../../public/home/service_card_gallery/5.jpg";
import image6 from "../../../public/home/service_card_gallery/6.jpg";

export default function ServicesGallery() {
    const { t } = useLanguage();

    const services = [
        { title: t.services.service_1.title, image: image1 },
        { title: t.services.service_2.title, image: image2 },
        { title: t.services.service_3.title, image: image3 },
        { title: t.services.service_4.title, image: image4 },
        { title: t.services.service_5.title, image: image5 },
        { title: t.services.service_6.title, image: image6 },
    ];

    return (
        <div className="relative w-full overflow-hidden bg-white px-[5.25vw] pt-[6vh] pb-[4vh] mobile:py-[3vh]">
            <div className="absolute w-full h-[3.5vh] top-[-2vh] left-0 bg-red mobile:hidden" />

            <h2 className="regular-header mobile:border-b-[0.222vh] mobile:border-black mobile:pb-[1.5vh] mobile:text-[9.75vw]">
                {t.services.title}
            </h2>

            {/* 3 columns on desktop, 2 columns on touch phones/tablets. */}
            <div className="mt-[2vh] grid grid-cols-3 gap-[1.25vw] mobile:mt-[3vh] mobile:grid-cols-2 mobile:gap-[4vw]">
                {services.map((service, i) => (
                    <LocaleLink key={i} href={`/services?active=${i}`} className="flex">
                        <ServiceCard title={service.title} image={service.image} />
                    </LocaleLink>
                ))}
            </div>
        </div>
    );
}
