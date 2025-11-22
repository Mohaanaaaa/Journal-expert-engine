import React from 'react';
import AnnouncementBanner from '../components/AnnouncementBanner';
import SubmitSection from '../components/SubmitSection';
import AboutSection from '../components/AboutSection';
import CurrentIssue from '../components/CurrentIssue';

const Home = () => {
  return (
    <>
      <AnnouncementBanner />
      
      <main className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 xl:px-8 py-4 sm:py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-1">
            <SubmitSection />
          </div>
          
          {/* Main Content */}
          <div className="lg:col-span-2 order-first lg:order-none">
            <AboutSection />
          </div>
          
          {/* Right Sidebar */}
          <div className="lg:col-span-1 order-last">
            <CurrentIssue />
          </div>
        </div>
      </main>
    </>
  );
};

export default Home;