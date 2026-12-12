import type { Metadata } from "next";
import { site } from "@/config/site";
import Reveal from "@/components/ui/Reveal";
import Hero from "@/components/home/Hero";
import Introduction from "@/components/home/Introduction";
import Services from "@/components/home/Services";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import SoldTransactions from "@/components/home/SoldTransactions";
import WhyWorkWithMe from "@/components/home/WhyWorkWithMe";
import MarketExpertise from "@/components/home/MarketExpertise";
import Testimonials from "@/components/home/Testimonials";
import ProcessTimeline from "@/components/home/ProcessTimeline";
import FinalCta from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Reveal>
        <Introduction />
      </Reveal>
      <Reveal>
        <Services />
      </Reveal>
      <Reveal>
        <FeaturedProperties />
      </Reveal>
      <Reveal>
        <SoldTransactions />
      </Reveal>
      <Reveal>
        <WhyWorkWithMe />
      </Reveal>
      <Reveal>
        <MarketExpertise />
      </Reveal>
      <Reveal>
        <Testimonials />
      </Reveal>
      <Reveal>
        <ProcessTimeline />
      </Reveal>
      <Reveal>
        <FinalCta />
      </Reveal>
    </>
  );
}
