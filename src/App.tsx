import React, { useState } from 'react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { CinemaModal } from './components/CinemaModal';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { GearWorkflow } from './components/GearWorkflow';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Services } from './components/Services';
import { WorkGallery } from './components/WorkGallery';
import { VIDEOS, type VideoProject } from './data/videos';

export const App: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<VideoProject | null>(null);
  const showreel = VIDEOS.find((v) => v.isShowreel) ?? VIDEOS[0];

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      {/* Subtle cinema film grain */}
      <div className="film-grain" aria-hidden="true" />

      <Navbar />

      <main>
        <Hero showreel={showreel} onOpenVideo={setSelectedVideo} />
        <WorkGallery onSelectVideo={setSelectedVideo} />
        <Achievements />
        <Services />
        <GearWorkflow />
        <About />
        <Contact />
      </main>

      <Footer />

      <CinemaModal
        project={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </div>
  );
};

export default App;
