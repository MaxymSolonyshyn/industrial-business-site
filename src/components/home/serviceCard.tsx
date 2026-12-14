"use client";

import Image, { StaticImageData } from "next/image";

interface ServiceCardProps {
    title: string;
    image: StaticImageData;
}

export default function ServiceCard({
                                      title,
                                      image,
                                  }: ServiceCardProps) {
    return (
        <div className="relative group flex h-[42.8vh] w-[28.7vw] flex-col rounded-[1.1575vw] bg-white transition-all duration-500 ease-in-out hover:shadow-[0_9px_9px_#00000040] mobile:h-auto mobile:w-full mobile:rounded-[3vw] mobile:shadow-[0_4px_14px_#00000030]">
            <div className="relative h-[71.25%] w-full overflow-hidden rounded-t-[1.1575vw] mobile:h-[16vh] mobile:rounded-t-[3vw]">
                <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="(max-width: 1024px) 46vw, 30vw"
                    className="h-full w-full object-cover transition-all duration-700 ease-in-out group-hover:scale-125"
                />
            </div>

            <div className="relative z-10 flex flex-1 items-center justify-center w-full text-center shadow-[0_4px_4px_#00000040] rounded-b-[1.1575vw] regular-text transition-colors duration-500 mobile:flex-none mobile:rounded-b-[3vw] mobile:h-[8vh] mobile:text-[3.9vw] mobile:leading-[2.4vh] mobile:shadow-none">
                {title}
            </div>
        </div>
    );
}