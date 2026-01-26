import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { FeaturedCauses } from "@/components/home/FeaturedCauses";
import { SpecialCampaign } from "@/components/home/SpecialCampaign";
import { Transparency } from "@/components/home/Transparency";
import { VolunteerCTA } from "@/components/home/VolunteerCTA";
import { ContactForm } from "@/components/home/ContactForm";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Stats />
      <FeaturedCauses />
      <SpecialCampaign />
      <Transparency />
      <VolunteerCTA />
      <ContactForm />
    </div>
  );
}
