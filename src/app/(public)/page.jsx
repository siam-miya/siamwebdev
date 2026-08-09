import Banner from "@/components/home/Banner";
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
   </>
  );
}
