import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Features from "../components/Features";
import Destinations from "../components/Destinations";
import FleetGallery from "../components/FleetGallery";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {

  return (

    <>

      <Navbar />

      <div id="home">
        <Hero />
      </div>

      <div id="services">
        <Services />
      </div>

      <div id="tours">
        <Destinations />
      </div>

      <div id="gallery">
        <FleetGallery />
      </div>

      <Features />

      <Testimonials />

      <div id="contact">
        <Contact />
      </div>

      <Footer />

    </>
  );
}