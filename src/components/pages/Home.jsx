"use client";

import React, { useState } from "react";
import {
  HeroSection,
  MushroomCatalog,
  Benefits,
  FAQ,
  MushroomDetailPage,
} from "../Index";

const Home = () => {
  const [selectedMushroom, setSelectedMushroom] = useState(null);

  const handleMushroomSelect = (mushroom) => {
    setSelectedMushroom(mushroom);
  };

  const handleBackToCatalog = () => {
    setSelectedMushroom(null);
  };

  if (selectedMushroom) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-lime-50">
        <main className="pt-20">
          <MushroomDetailPage mushroom={selectedMushroom} onBack={handleBackToCatalog} />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-lime-50">
      <main className="pt-20">
        <HeroSection />
        <MushroomCatalog onMushroomSelect={handleMushroomSelect} />
        <Benefits />
        <FAQ />
      </main>
    </div>
  );
};

export default Home;
