import React from 'react';
import AboutBanner from '@/components/about/AboutBanner'; // প্রয়োজন অনুযায়ী পাথ অ্যাডজাস্ট করে নিন
import MissionVision from '@/components/about/MissionVision';
import ResumeDetails from '@/components/about/ResumeDetails';
import ClientFeedback from '@/components/home/ClientFeedback';
import ClientLogos from '@/components/home/ClientLogos';

const AboutPage = () => {
  return (
    <main className="bg-[#FAF0E6] w-full overflow-x-hidden">
      <AboutBanner />
      <MissionVision />
      <ResumeDetails />
      <ClientFeedback />
      <ClientLogos/>
    </main>
  );
};

export default AboutPage;