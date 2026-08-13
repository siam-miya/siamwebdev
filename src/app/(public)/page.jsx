import Banner from "@/components/home/Banner";
import ClientFeedback from "@/components/home/ClientFeedback";
import ClientLogos from "@/components/home/ClientLogos";
import FAQSection from "@/components/home/FAQSection";
import PricingSection from "@/components/home/PricingSection";
import RecentWork from "@/components/home/RecentWork";
import ResumeSection from "@/components/home/ResumeSection";
import SimpleAbout from "@/components/home/SimpleAbout";
import Specialties from "@/components/home/Specialties";


export default function Home() {
  return (
   <>
   <Banner/>
   <Specialties/>
   <SimpleAbout/>
   <ResumeSection/>
   <RecentWork/>
   <ClientFeedback/>
   <ClientLogos/>
   <PricingSection/>
   <FAQSection/>
   </>
  );
}
