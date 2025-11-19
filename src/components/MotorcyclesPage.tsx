import { Header } from "./Header";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import motorcycle1 from "figma:asset/f631cd75bb7b722735626e517a13549af408b199.png";
import motorcycle2 from "figma:asset/0a0304f513c662d523f14c668e48f9843b8c972c.png";
import heroBanner from "figma:asset/712f6720b6d93c779a098b1a650fa81c6c040133.png";
import boxer150ug from "figma:asset/fac563441e3f755bcfcb5e286d84f19018b604b3.png";
import boxerBM125 from "figma:asset/e8ca5b10bb4218fa9bd3c131f34646bbb8b82e2a.png";
import boxer100ES from "figma:asset/fbbc4950535d6ce4eb065cf18e6bd6dc3c33c57b.png";
import boxer100S from "figma:asset/e821c1a3504047d7e6f9ee6f9d925167c32cef5b.png";
import boxerBMX125 from "figma:asset/d02502d557aa8dce2bc26e526da244891ef3be9c.png";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface MotorcyclesPageProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export function MotorcyclesPage({ onNavigate, currentPage }: MotorcyclesPageProps) {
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
              fontSize: 'clamp(3rem, 10vw, 10rem)'
            }}
          >
            Motorcycles
          </h1>
        </div>
      </div>

      {/* Motorcycles Content Section */}
      <div className="w-[80%] mx-auto py-24">
        {/* Motorcycles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
          {motorcycles.map((motorcycle, index) => (
            <div 
              key={motorcycle.id}
              className={`border-gray-300 ${
                index % 3 !== 2 ? 'md:border-r' : ''
              } ${
                index < 3 ? 'md:border-b' : ''
              }`}
            >
              <div className="p-8 flex items-center justify-center">
                <img 
                  src={motorcycle.image} 
                  alt={motorcycle.name}
                  className="w-3/4 h-auto object-contain"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="uppercase mb-3 text-gray-900">
                  {motorcycle.name}
                </h3>
                <button 
                  onClick={() => onNavigate(motorcycle.link)}
                  className="text-[#0238A5] hover:underline"
                >
                  Explore
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}

const motorcycles = [
  {
    id: 1,
    name: "BOXER BM 150UG",
    image: boxer150ug,
    link: "boxer-150"
  },
  {
    id: 2,
    name: "BOXER BM X125",
    image: boxerBMX125,
    link: "boxer-bm-x125"
  },
  {
    id: 3,
    name: "BOXER X 150",
    image: motorcycle2,
    link: "boxer-x-150"
  },
  {
    id: 4,
    name: "BOXER 100ES",
    image: boxer100ES,
    link: "boxer-100es"
  },
  {
    id: 5,
    name: "BOXER 100S",
    image: boxer100S,
    link: "boxer-100s"
  },
  {
    id: 6,
    name: "BOXER BM 125",
    image: boxerBM125,
    link: "boxer-bm-125"
  }
];