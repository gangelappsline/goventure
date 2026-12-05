import Hero from '../sections/Hero';
import About from '../sections/About';
import SloganBanner from '../sections/SloganBanner';
import Services from '../sections/Services';
import Packages from '../sections/Packages';
import SalesPitch from '../sections/SalesPitch';
import Advantages from '../sections/Advantages';
import Testimonials from '../sections/Testimonials';
import Policies from '../sections/Policies';
import Deals from '../sections/Deals';
import Process from '../sections/Process';
import Faq from '../sections/Faq';

export default function LandingPage() {
  return (
    <>
      <Hero />
      <About />
      <SloganBanner />
      <Services />
      <Packages />
      <SalesPitch />
      <Advantages />
      <Testimonials />
      <Policies />
      <Deals />
      <Process />
      <Faq />
    </>
  );
}
