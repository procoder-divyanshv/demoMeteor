'use client';

import { useState, useEffect } from 'react';
import { SolarSystem } from '@/components/solar-system';
import { Header } from '@/components/header';
import { MeteorDashboard } from '@/components/meteor-dashboard';
import {
  solarSystemData,
  type CelestialObject,
} from '@/lib/solar-system-data';
import { InfoPanel } from '@/components/info-panel';
import { LandingPage } from '@/components/landing-page';
import { AnimatePresence, motion } from 'framer-motion';

export default function Home() {
  const [selectedObjectId, setSelectedObjectId] = useState<string | null>(null);
  const [hoveredObjectId, setHoveredObjectId] = useState<string | null>(null);
  const [showLanding, setShowLanding] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (showLanding) {
        setIsExiting(true);
        setTimeout(() => {
          setShowLanding(false);
        }, 1000); // Duration of the fade-out animation
      }
    };

    window.addEventListener('wheel', handleScroll);
    window.addEventListener('touchmove', handleScroll);

    return () => {
      window.removeEventListener('wheel', handleScroll);
      window.removeEventListener('touchmove', handleScroll);
    };
  }, [showLanding]);

  const selectedObjectData = solarSystemData.find(
    (obj) => obj.id === selectedObjectId
  );

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-black">
      {showLanding && <LandingPage isExiting={isExiting} />}

      <div
        className={`w-full h-full transition-opacity duration-1000 ${
          showLanding ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="absolute top-0 left-0 w-full h-full z-30 pointer-events-none">
          <Header onOpenDashboard={() => setShowDashboard(true)} />
          <AnimatePresence>
            {selectedObjectId && selectedObjectData && (
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="absolute top-24 left-4 pointer-events-auto"
              >
                <InfoPanel
                  object={selectedObjectData as CelestialObject}
                  onClose={() => setSelectedObjectId(null)}
                  solarSystemData={solarSystemData}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <SolarSystem
          data={solarSystemData}
          onSelectObject={setSelectedObjectId}
          selectedObjectId={selectedObjectId}
          onHoverObject={setHoveredObjectId}
          hoveredObjectId={hoveredObjectId}
        />
      </div>

      <AnimatePresence>
        {showDashboard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div className="relative pointer-events-auto">
              <button
                onClick={() => setShowDashboard(false)}
                className="absolute -top-3 -right-3 z-10 h-8 w-8 rounded-full bg-white/10 border border-white/20 text-white/80 hover:bg-white/20"
                aria-label="Close Dashboard"
              >
                ×
              </button>
              <MeteorDashboard />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
