import React, { useRef, useState } from 'react';
import './App.css';

import {
  Header,
  Sidebar,
  ConstantsPanel,
  Section1,
  Section2,
  Section3,
  Section4,
  Section5,
  Section6,
  Section61,
  Section62,
  Section63,
  Section64,
  Section7,
  Section71,
  Section8,
  Section9,
  Section10,
  Section11,
  Section12,
  Section13,
  Section14,
  Section15,
  Section16,
  Section17,
  Section18,
  Section19,
  useCalculations,
} from './exports';

import { AboutUs } from './components/AboutUs/AboutUs';
import { ContactUs } from './components/ContactUs/ContactUs';

import { ThemeProvider } from "./context/ThemeContext";

function App() {
  const { constants, values, updateConstant } = useCalculations();
  const mainRef = useRef(null);
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <ThemeProvider>
      <div className="
        flex flex-col h-screen
        bg-light-bg dark:bg-dark-bg
        text-light-textPrimary dark:text-dark-textPrimary
        transition-all duration-300
      ">
        {/* Header */}
        <Header 
          onAboutClick={() => setCurrentPage('about')}
          onContactClick={() => setCurrentPage('contact')}
          currentPage={currentPage}
        />

        {/* About Us Page */}
        {currentPage === 'about' && (
          <AboutUs onBack={() => setCurrentPage('home')} />
        )}

        {/* Contact Us Page */}
        {currentPage === 'contact' && (
          <ContactUs onBack={() => setCurrentPage('home')} />
        )}

        {/* Main Content Area */}
        {currentPage === 'home' && (
          <div className="flex flex-1 overflow-hidden">
            <Sidebar onNavigate={handleNavigate} />

            <main
              ref={mainRef}
              className="
                flex-1 overflow-y-auto
                px-4 md:px-6 lg:px-8 py-6 md:py-8
                bg-light-bg dark:bg-dark-bg
                transition-all duration-300
              "
            >
              <ConstantsPanel constants={constants} onUpdate={updateConstant} />
              <Section1 values={values} />
              <Section2 values={values} />
              <Section3 values={values} />
              <Section4 values={values} />
              <Section5 values={values} />
              <Section6 values={values} />
              <Section61 values={values} />
              <Section62 values={values} />
              <Section63 values={values} />
              <Section64 values={values} />
              <Section7 values={values} />
              <Section71 values={values} />
              <Section8 values={values} />
              <Section9 values={values} />
              <Section10 values={values} />
              <Section11 values={values} />
              <Section12 values={values} />
              <Section13 values={values} />
              <Section14 values={values} />
              <Section15 values={values} />
              <Section16 values={values} />
              <Section17 values={values} />
              <Section18 values={values} />
              <Section19 values={values} />
            </main>
          </div>
        )}
      </div>
    </ThemeProvider>
  );
}

export default App;
