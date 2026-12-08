import React, { useState } from 'react';
import { BrandKitModal } from './components/BrandKitModal';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { DistrictFitPrivacy } from './components/DistrictFitPrivacy';
import { DistrictMarquee } from './components/DistrictMarquee';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { InstructionToInsights } from './components/InstructionToInsights';
import { InteractiveModal, ModalType } from './components/InteractiveModal';
import { LanguagePicker } from './components/LanguagePicker';
import { Navbar } from './components/Navbar';
import { OneToolTabs } from './components/OneToolTabs';
import { StudentTestimonials } from './components/StudentTestimonials';
import { SubjectActivitiesGrid } from './components/SubjectActivitiesGrid';
import { TeacherTestimonials } from './components/TeacherTestimonials';
import { WhatSetsApart } from './components/WhatSetsApart';

export const App: React.FC = () => {
  const [modalType, setModalType] = useState<ModalType>(null);
  const [searchSeed, setSearchSeed] = useState('');
  const [brandStudioOpen, setBrandStudioOpen] = useState(false);

  const handleOpenModal = (type: ModalType, initialQuery = '') => {
    setSearchSeed(initialQuery);
    setModalType(type);
  };

  return (
    <>
      <Navbar
        onOpenModal={(type) => handleOpenModal(type)}
        onOpenBrandStudio={() => setBrandStudioOpen(true)}
      />

      <main>
        <HeroSection
          onOpenModal={(type) => handleOpenModal(type)}
          onOpenBrandStudio={() => setBrandStudioOpen(true)}
        />
        <DistrictMarquee />
        <InstructionToInsights />
        <CapabilitiesBento onOpenModal={handleOpenModal} />
        <WhatSetsApart onOpenModal={(type) => handleOpenModal(type)} />
        <OneToolTabs />
        <DistrictFitPrivacy />
        <StudentTestimonials />
        <TeacherTestimonials />
        <SubjectActivitiesGrid onOpenModal={handleOpenModal} />
        <FooterSection
          onOpenModal={(type) => handleOpenModal(type)}
          onOpenBrandStudio={() => setBrandStudioOpen(true)}
        />
      </main>

      <LanguagePicker />
      <InteractiveModal
        modalType={modalType}
        initialQuery={searchSeed}
        onClose={() => setModalType(null)}
      />
      <BrandKitModal
        open={brandStudioOpen}
        onClose={() => setBrandStudioOpen(false)}
      />
    </>
  );
};

export default App;
