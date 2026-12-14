"use client";

import LocaleLink from "../language/localeLink";
import { useLanguage } from "../language/languageProvider";
import Image, { StaticImageData } from "next/image";
import arrow from "../../../public/arrow_circle_black.svg";

interface ProductsAndSolutionCardProps {
    title: string;
    text: string;
    image: StaticImageData;
    url: string;
}

export default function ProductsAndSolutionCard({
                                                    title,
                                                    text,
                                                    image,
                                                    url,
                                                }: ProductsAndSolutionCardProps) {
    const { t } = useLanguage();

    return (
        <>
            {/* Desktop / tablet card: image, framed title, description, read-more. */}
            <div className="relative flex min-h-36 h-[55.65vh] w-[16.719vw] flex-col pointer-events-none group rounded-[1.1575vw] bg-white shadow-[0_4px_4px_#00000040] transition-all duration-500 ease-in-out hover:shadow-[0_9px_9px_#00000040] mobile:hidden">
                <div className="relative h-[45%] w-full overflow-hidden rounded-[1.1575vw]">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        sizes="(max-width: 1024px) 1px, 17vw"
                        className="object-cover transition-all duration-700 ease-in-out group-hover:scale-125"
                    />
                </div>

                <div className="absolute left-1/2 z-20 my-[7%] w-[85%] -translate-x-1/2 transform-gpu border-2 border-white bg-white/15 px-[0.55125vw] py-[1.111vh] text-center text-white regular-text backdrop-blur-md transition-colors duration-300 group-hover:bg-white/5">
                    {title}
                </div>

                <div className="product-card-text z-10 mx-[6.23%] my-[6%] w-auto">
                    {text}
                </div>

                <div className="flex flex-row items-center mx-[6.23%] mt-auto mb-[1.5vw] pointer-events-auto cursor-pointer">
                    <LocaleLink
                        href={url}
                        aria-label={`${t.home.read_more}: ${title}`}
                        className="read-more border-b-[0.222vh] border-white transition-colors duration-300 group-hover:border-black"
                    >
                        {t.home.read_more}
                    </LocaleLink>
                    <Image
                        src={arrow}
                        alt=""
                        className="ml-[4%] w-[8%]"
                    />
                </div>
            </div>

            {/* Mobile card: full image with the title framed over the bottom. */}
            <LocaleLink
                href={url}
                aria-label={title}
                className="relative hidden aspect-square w-full overflow-hidden rounded-[3vw] shadow-[0_4px_14px_#00000030] mobile:block"
            >
                <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="(max-width: 1024px) 46vw, 1px"
                    className="object-cover"
                />
                <div className="absolute bottom-0 left-0 flex h-[8.4vh] w-full items-center justify-center rounded-b-[3vw] border-2 border-white bg-white/15 px-[3vw] text-center text-[3.6vw] font-semibold leading-[2.2vh] text-white backdrop-blur-md">
                    {title}
                </div>
            </LocaleLink>
        </>
    );
}