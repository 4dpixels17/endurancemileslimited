import { useState } from "react";
import { HomePage } from "./components/HomePage";
import { ContactUsPage } from "./components/ContactUsPage";
import { AboutUsPage } from "./components/AboutUsPage";
import { Boxer150Page } from "./components/Boxer150Page";
import { MotorcyclesPage } from "./components/MotorcyclesPage";
import { SparePartsPage } from "./components/SparePartsPage";
import { ServicePage } from "./components/ServicePage";
import { BodaLoanPage } from "./components/BodaLoanPage";
import { AccessoriesPage } from "./components/AccessoriesPage";
import { BoxerBMX125Page } from "./components/BoxerBMX125Page";
import { BoxerX150Page } from "./components/BoxerX150Page";
import { Boxer100ESPage } from "./components/Boxer100ESPage";
import { Boxer100SPage } from "./components/Boxer100SPage";
import { BoxerBM125Page } from "./components/BoxerBM125Page";
import { Toaster } from "sonner@2.0.3";

export default function App() {
  const [currentPage, setCurrentPage] = useState('Home');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Toaster 
        position="top-center" 
        richColors 
        toastOptions={{
          success: {
            style: {
              background: '#10b981',
              color: 'white',
              border: 'none',
            },
          },
          error: {
            style: {
              background: '#ef4444',
              color: 'white',
              border: 'none',
            },
          },
        }}
      />
      {currentPage === 'Contact Us' && <ContactUsPage onNavigate={handleNavigate} currentPage={currentPage} />}
      {currentPage === 'About Us' && <AboutUsPage onNavigate={handleNavigate} currentPage={currentPage} />}
      {currentPage === 'Request Quote' && <Boxer150Page onNavigate={handleNavigate} currentPage={currentPage} />}
      {currentPage === 'Motorcycle' && <MotorcyclesPage onNavigate={handleNavigate} currentPage={currentPage} />}
      {currentPage === 'Spare Parts' && <SparePartsPage onNavigate={handleNavigate} currentPage={currentPage} />}
      {(currentPage === 'Service' || currentPage === 'Service Center') && <ServicePage onNavigate={handleNavigate} currentPage={currentPage} />}
      {currentPage === 'Boda Loan' && <BodaLoanPage onNavigate={handleNavigate} currentPage={currentPage} />}
      {currentPage === 'Accessories' && <AccessoriesPage onNavigate={handleNavigate} currentPage={currentPage} />}
      {currentPage === 'boxer-150' && <Boxer150Page onNavigate={handleNavigate} currentPage={currentPage} />}
      {currentPage === 'boxer-bm-x125' && <BoxerBMX125Page onNavigate={handleNavigate} currentPage={currentPage} />}
      {currentPage === 'boxer-x-150' && <BoxerX150Page onNavigate={handleNavigate} currentPage={currentPage} />}
      {currentPage === 'boxer-100es' && <Boxer100ESPage onNavigate={handleNavigate} currentPage={currentPage} />}
      {currentPage === 'boxer-100s' && <Boxer100SPage onNavigate={handleNavigate} currentPage={currentPage} />}
      {currentPage === 'boxer-bm-125' && <BoxerBM125Page onNavigate={handleNavigate} currentPage={currentPage} />}
      {currentPage === 'Home' && <HomePage onNavigate={handleNavigate} currentPage={currentPage} />}
    </>
  );
}