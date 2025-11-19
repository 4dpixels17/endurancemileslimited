import { useState, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import helmetBlackImage from 'figma:asset/b6f576121a408e9c3b263cc7ad20558901c5abdc.png';
import helmetYellowImage from 'figma:asset/5cc06fe2dcb7434d79bc3b8e7a22a14cc6196c04.png';
import glovesYellowImage from 'figma:asset/55c814b92d3abad30c790989d7f0e961adddc14c.png';
import kneePadsImage from 'figma:asset/2c4a26b6844a41c6f79be568e90256796c5cfdf0.png';
import leatherJacketImage from 'figma:asset/6161f5b971cd74119ab15f4b36f99578a5de3991.png';
import motorcycleJacketImage from 'figma:asset/eb14d724828e4cc6dec6140e83dce4e4a50e5f08.png';
import sidiRacingBootsImage from 'figma:asset/612ac84d1dd268ee55183ba723fcac0b8c99a4d7.png';
import umbrellaImage from 'figma:asset/a33760dee65d41d294e125dfc7fdb13dc5accf6f.png';
import yellowHelmetNewImage from 'figma:asset/df8372c1cc89b5229b702a4fe1c676465ab6e690.png';
import blackHelmetNewImage from 'figma:asset/5cc06fe2dcb7434d79bc3b8e7a22a14cc6196c04.png';

const heroImages = [
  'https://images.unsplash.com/photo-1759776421981-c4ad3c596a10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwYWNjZXNzb3JpZXMlMjBoZWxtZXR8ZW58MXx8fHwxNzYzMDcxMzA1fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1627542178647-7ee979a62b4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwZ2VhciUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NjMwMTQwNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
];

const accessories = [
  {
    name: 'Yellow Helmet',
    image: yellowHelmetNewImage
  },
  {
    name: 'Knee Protection Pads',
    image: kneePadsImage
  },
  {
    name: 'Gloves',
    image: glovesYellowImage
  },
  {
    name: 'Leather Jacket',
    image: leatherJacketImage
  },
  {
    name: 'Motorcycle Jacket',
    image: motorcycleJacketImage
  },
  {
    name: 'Umbrella',
    image: umbrellaImage
  },
  {
    name: 'Black Helmet',
    image: blackHelmetNewImage
  },
  {
    name: 'Sidi Racing Boots',
    image: sidiRacingBootsImage
  }
];

export function Accessories() {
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
          </div>
        ))}

        {/* Content */}
        <div className="relative z-10 w-[80%] mx-auto h-full min-h-[320px] flex items-end justify-center pb-0">
          <div>
            <h1 
              className="text-8xl md:text-9xl uppercase tracking-wide text-center -mb-8"
              style={{ 
                fontFamily: "'Anton', sans-serif",
                fontSize: 'clamp(5rem, 10vw, 10rem)',
                color: '#F3F3F3'
              }}
            >
              Accessories
            </h1>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="w-full py-16" style={{ backgroundColor: '#F3F3F3' }}>
        <div className="w-[80%] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {accessories.map((accessory, index) => (
              <div key={index} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2.5">
                  <div className="h-80 relative bg-white rounded-3xl overflow-hidden flex items-center justify-center p-8">
                    <ImageWithFallback
                      src={accessory.image}
                      alt={accessory.name}
                      className="w-44 h-44 object-contain"
                    />
                  </div>
                  <div className="h-7 relative flex items-center">
                    <div className="text-black text-xl">{accessory.name}</div>
                  </div>
                </div>
                <button 
                  className="w-52 h-12 px-6 py-3 bg-white rounded-[100px] outline outline-1 outline-offset-[-1px] outline-blue-800 flex justify-center items-center gap-2.5 hover:bg-[#0238A5] hover:text-white transition-colors"
                >
                  <div className="text-lg leading-5">ORDER NOW</div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}