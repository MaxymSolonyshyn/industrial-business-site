"use client"

import Slider from "@/components/home/slider";
import MobileHero from "@/components/home/mobileHero";
import ServicesGallery from "@/components/home/servicesGallery";
import ProductsAndSolutionGallery from "@/components/home/productsAndSolutionGallery";
import OurMission from "@/components/home/ourMission";
import WhyChooseUs from "@/components/home/whyChooseUs";
import ContactWithUs from "@/components/home/contactWithUs";

export default function HomeClient() {
  return (
    <div>
        <Slider/>
        <MobileHero/>
        <ServicesGallery/>
        <ProductsAndSolutionGallery/>
        <OurMission/>
        <WhyChooseUs/>
        <ContactWithUs/>
    </div>
  );
}
