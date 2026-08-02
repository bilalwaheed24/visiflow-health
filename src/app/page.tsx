import { TopBar } from "@/components/layout/top-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyCallBar } from "@/components/layout/sticky-call-bar";
import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { Services } from "@/components/sections/services";
import { WhyUs } from "@/components/sections/why-us";
import { Compliance } from "@/components/sections/compliance";
import { Process } from "@/components/sections/process";
import { Specialties } from "@/components/sections/specialties";
import { Founder } from "@/components/sections/founder";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <TopBar />
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <Stats />
        <Services />
        <WhyUs />
        <Compliance />
        <Process />
        <Specialties />
        <Founder />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <StickyCallBar />
    </div>
  );
}
