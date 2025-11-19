import { useState, useEffect } from 'react';
import repaymentSchedule from "figma:asset/fb1aee46592cccd0af58374ba8f23c4682ca1b78.png";

const heroImages = [
  'https://images.unsplash.com/photo-1702355312099-a456eb7313b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwbG9hbiUyMGZpbmFuY2luZ3xlbnwxfHx8fDE3NjMwMzU1NDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1762858173521-a4a1204ac113?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwZGVhbGVyc2hpcCUyMGN1c3RvbWVyfGVufDF8fHx8MTc2MzAzNTU0NHww&ixlib=rb-4.1.0&q=80&w=1080'
];

export function BodaLoan() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Banner Slider */}
      <div className="relative w-full min-h-[320px] overflow-hidden">
        {/* Images */}
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full min-h-[320px] bg-cover bg-center transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url(${image})` }}
          >
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
        ))}

        {/* Content */}
        <div className="relative z-10 w-[80%] mx-auto h-full min-h-[320px] flex items-end pb-12">
          <h1 
            className="text-white text-5xl md:text-6xl lg:text-7xl uppercase tracking-wide"
            style={{ 
              fontFamily: "'Anton', sans-serif",
              textShadow: '4px 4px 8px rgba(0, 0, 0, 0.8)'
            }}
          >
            Boda Loan
          </h1>
        </div>
      </div>

      {/* Content Section */}
      <div className="w-full py-16" style={{ background: 'linear-gradient(to bottom, #F3F3F3 50%, white 50%)' }}>
        <div className="w-[80%] mx-auto">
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
      </div>
    </div>
  );
}