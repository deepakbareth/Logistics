import AboutUsSection from "../Components/homePage/AboutUsSection/AboutUsSection";
import Banner from "../Components/homePage/Banner/Banner";
import ContactCTA from "../Components/homePage/ContactCTA/ContactCTA";
import ServicesSection from "../Components/homePage/ServicesSection/ServicesSection";
import Footer from "../Components/Layout/Footer";
import Navbar from "../Components/Layout/Navbar";

export function Home() {
  return (
    <>
    <Navbar />
    <Banner />
  <AboutUsSection />
  <ServicesSection />
  <ContactCTA />
  <Footer
    />
    </>
  )
}