import { Header } from "./Header";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import heroBanner from "figma:asset/712f6720b6d93c779a098b1a650fa81c6c040133.png";
import repaymentSchedule from "figma:asset/fb1aee46592cccd0af58374ba8f23c4682ca1b78.png";

interface MotorcycleDetailPageProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  motorcycleName: string;
  motorcycleImage: string;
  description?: string;
}

export function MotorcycleDetailPage({ 
  onNavigate, 
  currentPage, 
  motorcycleName, 
  motorcycleImage,
  description 
}: MotorcycleDetailPageProps) {
  return (
    <div className="min-h-screen">
      <Header />
      <Navigation onNavigate={onNavigate} currentPage={currentPage} />
      
      {/* Hero Banner */}
      <div className="w-full relative -mt-4 bg-cover bg-center h-[400px] flex items-end justify-center pb-0" style={{ backgroundImage: `url(${heroBanner})` }}>
        {/* Black Overlay */}
        <div className="absolute inset-0 bg-black opacity-60"></div>
        
        <div className="w-[80%] mx-auto h-full flex items-end justify-center pb-0 relative z-10">
          <h1 
            className="text-white text-8xl md:text-9xl uppercase tracking-wide text-center -mb-8"
            style={{ 
              fontFamily: "'Anton', sans-serif",
              fontSize: 'clamp(2.5rem, 8vw, 8rem)'
            }}
          >
            {motorcycleName}
          </h1>
        </div>
      </div>

      {/* Watu Loan Section */}
      <div className="w-[80%] mx-auto py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-gray-100 rounded-lg p-8 md:p-12">
          {/* Watu Information - Left Side */}
          <div className="bg-white rounded-lg p-8 md:p-12 shadow-sm">
            <div className="mb-8">
              <h2 className="text-[#00BCD4] mb-6" style={{ fontSize: '3rem' }}>watu</h2>
              <h3 className="mb-6">Watu Loans</h3>
            </div>

            <p className="text-gray-700 mb-6">
              To qualify for a Loan, one is required to have the following:
            </p>

            <ul className="space-y-3 text-gray-700 mb-6">
              <li className="flex items-start">
                <span className="mr-3">•</span>
                <span>Borrower Original National ID</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">•</span>
                <span>KRA PIN Certificate</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">•</span>
                <span>Borrower's age should be 20 and above</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">•</span>
                <span>Guarantor original ID and should be 20 years and above</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">•</span>
                <span>A deposit of between Ksh.15,000 to Ksh.20,000 and from Ksh.50,000 for tuk-tuk financing</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">•</span>
                <span>A Safaricom Phone number that has been in use for the last 6 months</span>
              </li>
            </ul>

            <p className="text-gray-700 mb-6">
              One year comprehensive insurance will be provided for free
            </p>

            <p className="text-gray-900">
              Get In Touch Today! 0724844058
            </p>
          </div>

          {/* Repayment Schedule - Right Side */}
          <div className="flex items-center justify-center">
            <img 
              src={repaymentSchedule} 
              alt="Endurance Miles Repayment Schedule"
              className="w-full h-auto object-contain rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* Motorcycle Detail Content Section */}
      <div className="w-[80%] mx-auto py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Motorcycle Image */}
          <div className="flex items-center justify-center">
            <img 
              src={motorcycleImage} 
              alt={motorcycleName}
              className="w-full h-auto object-contain"
            />
          </div>

          {/* Motorcycle Details */}
          <div className="space-y-8">
            <h2 className="uppercase text-gray-900">
              {motorcycleName}
            </h2>
            
            <p className="text-gray-700 leading-relaxed">
              {description || `Experience the power and reliability of the ${motorcycleName}. Built with Bajaj's legendary engineering excellence, this motorcycle delivers exceptional performance for both daily commutes and long journeys.`}
            </p>

            <div className="space-y-6">
              <h3 className="uppercase text-gray-900">
                Key Features
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-[#0238A5] mr-3">•</span>
                  <span>Powerful and fuel-efficient engine</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#0238A5] mr-3">•</span>
                  <span>Advanced suspension system for smooth rides</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#0238A5] mr-3">•</span>
                  <span>Durable build quality for long-lasting performance</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#0238A5] mr-3">•</span>
                  <span>Stylish design with modern aesthetics</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#0238A5] mr-3">•</span>
                  <span>Easy maintenance and affordable spare parts</span>
                </li>
              </ul>
            </div>

            <div className="pt-6">
              <button 
                onClick={() => onNavigate('Request Quote')}
                className="bg-white text-[#0238A5] border-2 border-[#0238A5] px-8 py-3 rounded-full hover:bg-[#0238A5] hover:text-white transition-all duration-300"
              >
                Request Quote
              </button>
            </div>
          </div>
        </div>

        {/* Back to Motorcycles */}
        <div className="mt-16 text-center">
          <button 
            onClick={() => onNavigate('Motorcycle')}
            className="text-[#0238A5] hover:underline"
          >
            ← Back to All Motorcycles
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}