"use client";

import Image from "next/image";
import ContactForm from "../contacts/contactForm";
import { useLanguage } from "../language/languageProvider";
import image from "../../../public/contacts/big.jpg";

export default function ContactWithUs() {
    const { t } = useLanguage();

    return (
        <div id="form" className="relative h-auto w-full bg-white px-[5.25vw] pt-[2vh] pb-[6vh] mobile:pt-0">
            <div className="flex flex-row w-full h-auto bg-white rounded-[0.888vw] shadow-[0_2px_8px_#00000040] mobile:flex-col mobile:rounded-none mobile:shadow-none">

                <ContactForm
                    className="flex flex-col w-[50%] h-full px-[3vw] pb-[4vh] gap-[1.5vh] mobile:w-full mobile:px-0 mobile:pb-0 mobile:gap-[2vh]"
                    titleClassName="mobile:border-b-[0.222vh] mobile:border-black mobile:pb-[1.5vh] mobile:text-[9.75vw]"
                />

                <div className="relative w-[50%] overflow-hidden rounded-r-[0.888vw] mobile:hidden">
                    <Image
                        src={image}
                        alt={t.home.contact_with_us.image_alt}
                        fill
                        sizes="50vw"
                        className="object-cover"
                    />
                </div>

            </div>
        </div>
    );
}
