import { ImageWithFallback } from './figma/ImageWithFallback';
import garageBackground from 'figma:asset/77b4254dea1f2b85f1bd28b6bc20176d5c9ce426.png';
import motorcycleImage from 'figma:asset/90219d3bb3ab51ac376f68ee1f0634236ce03921.png';
import bikesImage from 'figma:asset/5e56c15c245915e456900fe41ccb84f33107437c.png';
import cityBackground from 'figma:asset/710ba71ad3f0a03cbe9bcc68af5ad988db19d416.png';
import twoBikes from 'figma:asset/e5252b16e6ceb9da31894b3b36c8188368736e2e.png';
import blueBike from 'figma:asset/5e56c15c245915e456900fe41ccb84f33107437c.png';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroSectionProps {
  onNavigate?: (page: string) => void;
}

const slides = [
  {
    title: "A SMARTER\nNEW BAJAJ",
    subtitle: "Experience the power of innovation",
    background: garageBackground,
    image: motorcycleImage,
    buttonText: "REQUEST QUOTE"
  },
  {
    title: "RIDE WITH\nCONFIDENCE",
    subtitle: "Premium motorcycles for every journey",
    background: garageBackground,
    image: blueBike,
    buttonText: "EXPLORE NOW"
  },
  {
    title: "ENDURANCE\nMILES",
    subtitle: "Your trusted motorcycle partner",
    background: cityBackground,
    image: twoBikes,
    buttonText: "GET STARTED"
  }
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      className="min-h-[60vh] sm:min-h-[65vh] lg:min-h-[70vh] relative overflow-hidden"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${slides[currentSlide].background})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/20 z-10"></div>
          
          {/* Content Container */}
          <div className="relative z-20 w-4/5 mx-auto px-4 sm:px-6 lg:px-4 h-full">
            {/* Mobile: Flex Column Layout | Large: Grid 2-Column Layout */}
            <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-8 items-center lg:items-center h-full min-h-[60vh] sm:min-h-[65vh] lg:min-h-[70vh] py-8 lg:py-16">              
              {/* Text Content - Mobile: Top | Large: Left Column */}
              <motion.div 
                className="text-white z-10 text-center lg:text-left flex flex-col justify-center order-1 lg:order-1 mb-8 lg:mb-0"
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              >
                <h1 
                  className="font-extrabold mb-4 sm:mb-6 lg:mb-8"
                  style={{
                    color: 'white',
                    fontSize: 'clamp(48px, 10vw, 96px)',
                    fontFamily: 'Plus Jakarta Sans',
                    fontWeight: '800',
                    lineHeight: 'clamp(52px, 10vw, 100px)',
                    wordWrap: 'break-word',
                    whiteSpace: 'pre-line'
                  }}
                >
                  {slides[currentSlide].title}
                </h1>
                
                <p
                  className="text-xl sm:text-2xl mb-6 text-gray-200"
                >
                  {slides[currentSlide].subtitle}
                </p>
                
                <div 
                  onClick={() => onNavigate?.('Request Quote')}
                  className="px-10 py-4 bg-white hover:bg-[#0238A5] rounded-[100px] outline outline-1 outline-offset-[-1px] outline-blue-800 inline-flex justify-center items-center gap-2.5 cursor-pointer group mt-4 sm:mt-6 mx-auto lg:mx-0 w-fit"
                  style={{
                    transition: 'background-color 599ms ease-out'
                  }}
                >
                  <div 
                    className="justify-start text-black group-hover:text-white text-sm sm:text-base lg:text-lg font-extrabold font-['Plus_Jakarta_Sans'] leading-tight"
                    style={{
                      transition: 'color 599ms ease-out'
                    }}
                  >
                    {slides[currentSlide].buttonText}
                  </div>
                </div>
              </motion.div>
              
              {/* Motorcycle Image - Mobile: Bottom | Large: Right Column */}
              <motion.div 
                className="flex justify-center lg:justify-start items-center order-2 lg:order-2 mt-8 lg:mt-0 w-full"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              >
                <div className="w-full max-w-md lg:max-w-lg xl:max-w-xl">
                  <ImageWithFallback
                    src={slides[currentSlide].image}
                    alt="Bajaj Motorcycle"
                    className={`w-full h-auto object-contain drop-shadow-2xl transform ${
                      currentSlide === 0 
                        ? 'scale-125' 
                        : currentSlide === 1 
                        ? 'scale-[1.7]' 
                        : 'scale-125 lg:scale-[1.65]'
                    }`}
                  />
                </div>
              </motion.div>
              
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-white w-8' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}