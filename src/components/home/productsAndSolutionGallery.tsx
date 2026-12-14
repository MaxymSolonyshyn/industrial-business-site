"use client";

import { useLanguage } from "../language/languageProvider";
import ProductsAndSolutionCard from "./productsAndSolutionCard";
import image1 from "../../../public/home/products_and_solution_gallery/1.jpg";
import image2 from "../../../public/home/products_and_solution_gallery/2.jpg";
import image3 from "../../../public/home/products_and_solution_gallery/3.jpg";
import image4 from "../../../public/home/products_and_solution_gallery/4.jpg";
import image5 from "../../../public/home/products_and_solution_gallery/5.jpg";

export default function ProductsAndSolutionGallery() {
    const { t } = useLanguage();

    return (
        <div className="relative w-full overflow-hidden bg-white px-[5.25vw] pb-[2vw] mobile:pb-[5vw]">
            <h2 className="regular-header mobile:border-b-[0.222vh] mobile:border-black mobile:pb-[1.5vh] mobile:text-[9.75vw]">
                {t.products_and_solutions.title}
            </h2>

            <div className="mt-[2vh] flex w-full flex-row justify-between mobile:mt-[3vh] mobile:grid mobile:grid-cols-2 mobile:gap-[4vw]">

                <ProductsAndSolutionCard
                    title={t.products_and_solutions.product_1.title}
                    text={t.products_and_solutions.product_1.text}
                    image={image1}
                    url="/products_and_solutions?active=0"
                />

                <ProductsAndSolutionCard
                    title={t.products_and_solutions.product_2.title}
                    text={t.products_and_solutions.product_2.text}
                    image={image2}
                    url="/products_and_solutions?active=1"
                />

                <ProductsAndSolutionCard
                    title={t.products_and_solutions.product_3.title}
                    text={t.products_and_solutions.product_3.text}
                    image={image3}
                    url="/products_and_solutions?active=2"
                />

                <ProductsAndSolutionCard
                    title={t.products_and_solutions.product_4.title}
                    text={t.products_and_solutions.product_4.text}
                    image={image4}
                    url="/products_and_solutions?active=3"
                />

                <ProductsAndSolutionCard
                    title={t.products_and_solutions.product_5.title}
                    text={t.products_and_solutions.product_5.text}
                    image={image5}
                    url="/products_and_solutions?active=4"
                />
            </div>
        </div>
    );
}