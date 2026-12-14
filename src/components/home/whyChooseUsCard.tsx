"use client";

import Image, { StaticImageData } from "next/image";

interface WhyChooseUsCardProps {
    title_1: string;
    title_2: string;
    text: string;
    image: StaticImageData;
}

export default function WhyChooseUsCard({
                                                    title_1,
                                                    title_2,
                                                    text,
                                                    image,
                                                }: WhyChooseUsCardProps) {

    return (
        <div className="flex flex-col items-center gap-[3.7vh] mobile:gap-[2.5vh]">
            <Image
                src={image}
                alt={title_1 + " " + title_2}
                className="h-[35.111vh] w-auto object-contain mobile:h-[20vh]"
            />

            <div className="why-choose-us-header rounded-[0.2894vw] bg-red mobile:rounded-[2vw] mobile:px-[6vw] mobile:py-[1.4vh] mobile:text-[4.4vw] mobile:leading-[2.7vh]">
                <p>{title_1}</p>
                <p>{title_2}</p>
            </div>

            <p className="regular-text w-[17vw] text-center font-normal mobile:w-[72vw] mobile:text-[3.6vw] mobile:leading-[2.2vh]">
                {text}
            </p>
        </div>
    );
}