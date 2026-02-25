import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/home/HeroSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import ProductsSection from "@/components/home/ProductsSection";
import SaleBanner from "@/components/home/SaleBanner";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import BlogSection from "@/components/home/BlogSection";
import PartnersSection from "@/components/home/PartnersSection";
import "@/styles/Homepage.css";

const Index = () => {
  return (
    <div>
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <CategoriesSection />
        <ProductsSection />
        <SaleBanner />
        <TestimonialsSection />
        <BlogSection />
        <PartnersSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
