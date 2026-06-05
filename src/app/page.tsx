import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PageLoader } from "@/components/page-loader";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Fields } from "@/components/sections/fields";
import { Programs } from "@/components/sections/programs";
import { Mentors } from "@/components/sections/mentors";
import { Achievements } from "@/components/sections/achievements";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <PageLoader />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Fields />
        <Programs />
        <Mentors />
        <Achievements />
        <Testimonials />
        <Faq />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
