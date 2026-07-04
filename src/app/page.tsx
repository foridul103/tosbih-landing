import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Screenshots from "@/components/Screenshots";
import WhyChoose from "@/components/WhyChoose";
import Statistics from "@/components/Statistics";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import Download from "@/components/Download";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <Screenshots />
      <WhyChoose />
      <Statistics />
      <Testimonials />
      <Faq />
      <Download />
    </main>
  );
}
