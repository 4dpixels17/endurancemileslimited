import image_e22af5954d4b50094b33b5e02d99df1b273b3865 from 'figma:asset/e22af5954d4b50094b33b5e02d99df1b273b3865.png';
import image_chrome_muffler from 'figma:asset/9c4556abe93583a61ae937bf263940b3001fc4f0.png';
import image_436b92c7e458514b2f11dd4bf1b7efa0be5f6d05 from 'figma:asset/436b92c7e458514b2f11dd4bf1b7efa0be5f6d05.png';
import image_blue_chrome_muffler from 'figma:asset/ac1099b17af1deab46da8c1421de6dcfee1e8113.png';
import image_68c3209a4350f50b492f40ef62573ceea5ba4ae1 from 'figma:asset/68c3209a4350f50b492f40ef62573ceea5ba4ae1.png';
import image_dcadce481b5b9f239e16e52de0649d65b74fe41e from 'figma:asset/dcadce481b5b9f239e16e52de0649d65b74fe41e.png';
import image_crankcase_rh from 'figma:asset/0b20d9492fa6ca95e681b20167081e3f8d01f872.png';
import image_4fd05d1f5c01493aa6f65d58c763dd7bdb33a8ad from 'figma:asset/4fd05d1f5c01493aa6f65d58c763dd7bdb33a8ad.png';
import image_eef01070e132990e7de0c8cf79943fd67dcb38cc from 'figma:asset/eef01070e132990e7de0c8cf79943fd67dcb38cc.png';
import image_ht_coil from 'figma:asset/5538aa535e38c2c8688df85a735956f3712fa069.png';
import image_slide_cover from 'figma:asset/5bab8ae4dc1730f7fca38c892a18695db11cc4bf.png';
import image_2ca328ded306cdbd6c97341023eb9ddb95df4959 from 'figma:asset/2ca328ded306cdbd6c97341023eb9ddb95df4959.png';
import image_2969b8010c51eca33bd273e05937490dd5328880 from 'figma:asset/2969b8010c51eca33bd273e05937490dd5328880.png';
import image_b98c9b980680ee4f49b0b98921658ffbbfb64b6c from 'figma:asset/b98c9b980680ee4f49b0b98921658ffbbfb64b6c.png';
import image_24a317a3ea0b08d720b7affae54bf7ffd80a5456 from 'figma:asset/24a317a3ea0b08d720b7affae54bf7ffd80a5456.png';
import image_f05628fd0d0200876df1acfb4835ca9f4d434c79 from 'figma:asset/f05628fd0d0200876df1acfb4835ca9f4d434c79.png';
import image_990a806e819ba1dd4eb14065d03509ea542fdfaa from 'figma:asset/990a806e819ba1dd4eb14065d03509ea542fdfaa.png';
import image_bc9ad1d9c2624a9fb66b633ff55160c994231644 from 'figma:asset/bc9ad1d9c2624a9fb66b633ff55160c994231644.png';
import image_67475f7fd8297dfdcc9fb8287c85d7ac4886b09a from 'figma:asset/67475f7fd8297dfdcc9fb8287c85d7ac4886b09a.png';
import image_793617e88dbb4dfdf03d5ee798f8f6fa5e6d3d08 from 'figma:asset/793617e88dbb4dfdf03d5ee798f8f6fa5e6d3d08.png';
import { Header } from "./Header";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import heroImage from "figma:asset/a3975c6b62e12accb0aa451530bcc5e7fbcb5f76.png";
import { useState } from "react";

interface SparePartsPageProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const spareParts = [
  {
    name: "Slider Cover",
    stock: 18,
    model: "Boxers",
    image: image_dcadce481b5b9f239e16e52de0649d65b74fe41e
  },
  {
    name: "Crankcase_RH",
    stock: 10,
    model: "Boxers",
    image: image_crankcase_rh
  },
  {
    name: "CrankShaft",
    stock: 10,
    model: "Boxer Model BM 150 cc",
    image: image_2ca328ded306cdbd6c97341023eb9ddb95df4959
  },
  {
    name: "Clutch Cover",
    stock: 7,
    model: "Boxers",
    image: image_2969b8010c51eca33bd273e05937490dd5328880
  },
  {
    name: "Magneto Assembly & Oil Seal",
    stock: 2,
    model: "Boxers",
    image: image_b98c9b980680ee4f49b0b98921658ffbbfb64b6c
  },
  {
    name: "Sprocket Driven Cam 32T",
    stock: 3,
    model: "Boxer Model BM 150 & BM 100 KS",
    image: image_24a317a3ea0b08d720b7affae54bf7ffd80a5456
  },
  {
    name: "Oil Pump",
    stock: 10,
    model: "Platina Model PL 125 cc",
    image: image_f05628fd0d0200876df1acfb4835ca9f4d434c79
  },
  {
    name: "Change Drum",
    stock: 5,
    model: "Boxer Model BM 150 cc",
    image: image_990a806e819ba1dd4eb14065d03509ea542fdfaa
  },
  {
    name: "Switch Control",
    stock: 2,
    model: "Boxer Model BM 150 cc",
    image: image_bc9ad1d9c2624a9fb66b633ff55160c994231644
  },
  {
    name: "Piston Assembly",
    stock: 3,
    model: "Boxer Model BM 150",
    image: image_67475f7fd8297dfdcc9fb8287c85d7ac4886b09a
  },
  {
    name: "Mesh Oil Filter",
    stock: 12,
    model: "Boxer Model BM 150 & BM 100 KS",
    image: image_793617e88dbb4dfdf03d5ee798f8f6fa5e6d3d08
  },
  {
    name: "Side Cover",
    stock: 9,
    model: "Boxers",
    image: image_e22af5954d4b50094b33b5e02d99df1b273b3865
  },
  {
    name: "Drum Brake",
    stock: 5,
    model: "Boxer BM 100 KS",
    image: image_436b92c7e458514b2f11dd4bf1b7efa0be5f6d05
  },
  {
    name: "LH Side Mirror",
    stock: 5,
    model: "Platina PL 125",
    image: image_68c3209a4350f50b492f40ef62573ceea5ba4ae1
  },
  {
    name: "Shield Muffler",
    stock: 10,
    model: "Boxer Model BM 150 cc",
    image: image_blue_chrome_muffler
  },
  {
    name: "Cylinder Block",
    stock: 5,
    model: "Boxer Model BM 150 cc",
    image: image_eef01070e132990e7de0c8cf79943fd67dcb38cc
  },
  {
    name: "Brake Pads",
    stock: 8,
    model: "Boxer Model BM 150 cc",
    image: image_4fd05d1f5c01493aa6f65d58c763dd7bdb33a8ad
  },
  {
    name: "HT Coil",
    stock: 10,
    model: "Boxer Model BM 150 cc",
    image: image_ht_coil
  }
];

const recommendations = [
  {
    name: "Slider Cover",
    stock: 18,
    model: "Boxers",
    image: image_dcadce481b5b9f239e16e52de0649d65b74fe41e
  },
  {
    name: "Crankcase_RH",
    stock: 10,
    model: "Boxers",
    image: image_crankcase_rh
  },
  {
    name: "Cap Oil Filter",
    stock: 5,
    model: "Boxer Model BM 100 cc, KS, BM 150 cc",
    image: image_793617e88dbb4dfdf03d5ee798f8f6fa5e6d3d08
  },
  {
    name: "Cylinder Block",
    stock: 5,
    model: "Boxer Model BM 150 cc",
    image: image_eef01070e132990e7de0c8cf79943fd67dcb38cc
  },
  {
    name: "Brake Pads",
    stock: 8,
    model: "Boxer Model BM 150 cc",
    image: image_4fd05d1f5c01493aa6f65d58c763dd7bdb33a8ad
  }
];

export function SparePartsPage({ onNavigate, currentPage }: SparePartsPageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentPageNum, setCurrentPageNum] = useState(1);
  const [mobileSlide, setMobileSlide] = useState(0);
  const itemsPerPage = 4;
  const itemsPerGridPage = 12; // 3 rows × 4 columns
  const maxSlides = Math.ceil(recommendations.length / itemsPerPage);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % maxSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + maxSlides) % maxSlides);
  };

  const nextMobileSlide = () => {
    setMobileSlide((prev) => (prev + 1) % recommendations.length);
  };

  const prevMobileSlide = () => {
    setMobileSlide((prev) => (prev - 1 + recommendations.length) % recommendations.length);
  };

  const visibleRecommendations = recommendations.slice(
    currentSlide * itemsPerPage,
    (currentSlide + 1) * itemsPerPage
  );

  const handleSearch = () => {
    setActiveSearch(searchTerm);
    setCurrentPageNum(1); // Reset to first page when searching
  };

  const handleClearSearch = () => {
    setSearchTerm("");
    setActiveSearch("");
    setCurrentPageNum(1);
  };

  const filteredParts = activeSearch
    ? spareParts.filter(part => 
        part.name.toLowerCase().includes(activeSearch.toLowerCase()) ||
        part.model.toLowerCase().includes(activeSearch.toLowerCase())
      )
    : spareParts;

  // Calculate pagination for filtered parts
  const totalPages = Math.ceil(filteredParts.length / itemsPerGridPage);
  const startIndex = (currentPageNum - 1) * itemsPerGridPage;
  const endIndex = startIndex + itemsPerGridPage;
  const currentPageParts = filteredParts.slice(startIndex, endIndex);

  const handleNextPage = () => {
    if (currentPageNum < totalPages) {
      setCurrentPageNum(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevPage = () => {
    if (currentPageNum > 1) {
      setCurrentPageNum(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePageClick = (pageNum: number) => {
    setCurrentPageNum(pageNum);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <Navigation onNavigate={onNavigate} currentPage={currentPage} />
      
      {/* Hero Section */}
      <div 
        className="relative w-full min-h-[320px] bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="relative z-10 w-[80%] mx-auto h-full min-h-[320px] flex items-end justify-center pb-0">
          <div>
            <h1 
              className="text-white text-8xl md:text-9xl uppercase tracking-wide text-center"
              style={{ 
                fontFamily: "'Anton', sans-serif",
                fontSize: 'clamp(5rem, 10vw, 10rem)'
              }}
            >
              Spare Parts
            </h1>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="w-full py-16 bg-white -mt-20">
        <div className="w-[80%] mx-auto">
          <div className="max-w-[1258px] mx-auto bg-white rounded-3xl p-8 flex items-center justify-between gap-8 flex-wrap lg:flex-nowrap relative z-20">
            <div className="text-black text-3xl font-[Anton]">
              All you need
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 flex-1 w-full sm:max-w-2xl">
              <div className="flex-1 w-full px-3 py-2 rounded-[53px] outline outline-1 outline-offset-[-1px] outline-neutral-200 flex items-center gap-2.5">
                <div className="size-8 relative overflow-hidden flex-shrink-0 flex items-center justify-center">
                  <svg className="size-7 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input 
                  type="text"
                  placeholder="Search"
                  className="flex-1 text-zinc-500 text-xl bg-transparent outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSearch();
                    }
                  }}
                />
                <button 
                  onClick={handleSearch}
                  className="hidden sm:flex px-5 py-2 bg-black rounded-[100px] items-center gap-2.5 hover:bg-[#0238A5] transition-colors flex-shrink-0"
                >
                  <div className="text-white text-lg">Search</div>
                </button>
              </div>
              {/* Search button for mobile - full width below input */}
              <button 
                onClick={handleSearch}
                className="sm:hidden w-full px-5 py-3 bg-black rounded-[100px] flex justify-center items-center gap-2.5 hover:bg-[#0238A5] transition-colors"
              >
                <div className="text-white text-lg">Search</div>
              </button>
            </div>
            
            {activeSearch && (
              <button
                onClick={handleClearSearch}
                className="px-5 py-2.5 bg-gray-200 rounded-[100px] flex items-center gap-2.5 hover:bg-gray-300 transition-colors"
              >
                <div className="text-black text-lg">Clear Search</div>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Spare Parts Grid */}
      <div className="w-full py-16 bg-white">
        <div className="w-[80%] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {currentPageParts
              .map((part, index) => (
                <div key={index} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2.5">
                    <div className="h-80 relative bg-zinc-100 rounded-3xl overflow-hidden flex items-center justify-center p-8">
                      <ImageWithFallback
                        src={part.image}
                        alt={part.name}
                        className="w-44 h-44 object-contain"
                      />
                    </div>
                    <div className="h-7 relative flex items-center justify-between">
                      <div className="text-black text-xl">{part.name}</div>
                      <div className="text-black text-xs">{part.stock} Left</div>
                    </div>
                    <div className="text-black">
                      <span className="text-xs">For </span>
                      <span className="text-sm">{part.model}</span>
                    </div>
                  </div>
                  <a 
                    href={`https://wa.me/254719899757?text=Hi, I'd like to reach out for inquiry about ${encodeURIComponent(part.name)} for ${encodeURIComponent(part.model)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-52 h-12 px-6 py-3 bg-white rounded-[100px] outline outline-1 outline-offset-[-1px] outline-blue-800 flex justify-center items-center gap-2.5 hover:bg-[#0238A5] hover:text-white transition-colors"
                  >
                    <div className="text-lg leading-5">ORDER NOW</div>
                  </a>
                </div>
              ))}
          </div>

          {/* Pagination */}
          {!activeSearch && (
            <div className="flex flex-wrap justify-center items-center gap-2 mt-16">
              <button
                className={`px-3 py-2 rounded-lg flex justify-center items-center gap-2 ${currentPageNum === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-200 transition-colors'}`}
                onClick={handlePrevPage}
                disabled={currentPageNum === 1}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <div className="text-base hidden sm:block">Previous</div>
              </button>
              
              <div className="flex justify-start items-center gap-2">
                {Array.from({ length: totalPages }, (_, index) => (
                  <button
                    key={index}
                    className={`px-3 py-2 rounded-lg ${currentPageNum === index + 1 ? 'bg-[#0238A5] text-white' : 'hover:bg-gray-200 transition-colors'}`}
                    onClick={() => handlePageClick(index + 1)}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
              
              <button
                className={`px-3 py-2 rounded-lg flex justify-center items-center gap-2 ${currentPageNum === totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-200 transition-colors'}`}
                onClick={handleNextPage}
                disabled={currentPageNum === totalPages}
              >
                <div className="text-base hidden sm:block">Next</div>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}

          {/* Search Results Info */}
          {activeSearch && (
            <div className="mt-8 text-center">
              <p className="text-gray-600">
                Found {filteredParts.length} result{filteredParts.length !== 1 ? 's' : ''} for "{activeSearch}"
              </p>
            </div>
          )}

          {/* Pagination for Search Results */}
          {activeSearch && totalPages > 1 && (
            <div className="flex flex-wrap justify-center items-center gap-2 mt-16">
              <button
                className={`px-3 py-2 ${currentPageNum === 1 ? 'opacity-50 cursor-not-allowed' : 'rounded-lg flex justify-center items-center gap-2 hover:bg-gray-200 transition-colors'}`}
                onClick={handlePrevPage}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <div className="text-base hidden sm:block">Previous</div>
              </button>
              
              <div className="flex justify-start items-center gap-2">
                {Array.from({ length: totalPages }, (_, index) => (
                  <button
                    key={index}
                    className={`px-3 py-2 ${currentPageNum === index + 1 ? 'bg-[#0238A5] text-white' : 'rounded-lg hover:bg-gray-200 transition-colors'}`}
                    onClick={() => handlePageClick(index + 1)}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
              
              <button
                className={`px-3 py-2 ${currentPageNum === totalPages ? 'opacity-50 cursor-not-allowed' : 'rounded-lg flex justify-center items-center gap-2 hover:bg-gray-200 transition-colors'}`}
                onClick={handleNextPage}
              >
                <div className="text-base hidden sm:block">Next</div>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Recommendations Section */}
      <div className="w-full py-16 bg-white">
        <div className="w-[80%] mx-auto">
          {/* Desktop/Tablet view - header with arrows on the right */}
          <div className="hidden md:flex justify-center items-center mb-12">
            <h2 className="flex-1 text-left text-black text-3xl font-[Anton]">Explore Our Recommendations</h2>
            <div className="flex items-center gap-2">
              <button
                className="w-10 h-10 rounded-full border-2 border-gray-300 flex justify-center items-center hover:border-[#0238A5] hover:bg-[#0238A5] hover:text-white transition-all"
                onClick={prevSlide}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                className="w-10 h-10 rounded-full border-2 border-gray-300 flex justify-center items-center hover:border-[#0238A5] hover:bg-[#0238A5] hover:text-white transition-all"
                onClick={nextSlide}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile view - header only */}
          <div className="md:hidden mb-8">
            <h2 className="text-left text-black text-3xl font-[Anton]">Explore Our Recommendations</h2>
          </div>
          
          {/* Desktop/Tablet Grid */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-8 transition-opacity duration-500">
            {visibleRecommendations.map((part, index) => (
              <div key={index} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2.5">
                  <div className="h-80 relative bg-zinc-100 rounded-3xl overflow-hidden flex items-center justify-center p-8">
                    <ImageWithFallback
                      src={part.image}
                      alt={part.name}
                      className="w-44 h-44 object-contain bg-[rgba(0,0,0,0)]"
                    />
                  </div>
                  <div className="h-7 relative flex items-center justify-between">
                    <div className="text-black text-xl">{part.name}</div>
                    <div className="text-black text-xs">{part.stock} Left</div>
                  </div>
                  <div className="text-black">
                    <span className="text-xs">For </span>
                    <span className="text-sm">{part.model}</span>
                  </div>
                </div>
                <a 
                  href={`https://wa.me/254719899757?text=Hi, I'd like to order ${encodeURIComponent(part.name)} for ${encodeURIComponent(part.model)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-52 h-12 px-6 py-3 bg-white rounded-[100px] outline outline-1 outline-offset-[-1px] outline-blue-800 flex justify-center items-center gap-2.5 hover:bg-[#0238A5] hover:text-white transition-colors"
                >
                  <div className="text-lg leading-5">ORDER NOW</div>
                </a>
              </div>
            ))}
          </div>

          {/* Mobile Carousel - Single Item with Side Arrows */}
          <div className="md:hidden relative flex items-center gap-4">
            {/* Left Arrow */}
            <button
              className="flex-shrink-0 w-10 h-10 rounded-full border-2 border-gray-300 flex justify-center items-center hover:border-[#0238A5] hover:bg-[#0238A5] hover:text-white transition-all"
              onClick={prevMobileSlide}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Single Product Card */}
            <div className="flex-1 flex flex-col gap-4">
              <div className="flex flex-col gap-2.5">
                <div className="h-80 relative bg-zinc-100 rounded-3xl overflow-hidden flex items-center justify-center p-8">
                  <ImageWithFallback
                    src={recommendations[mobileSlide].image}
                    alt={recommendations[mobileSlide].name}
                    className="w-44 h-44 object-contain bg-[rgba(0,0,0,0)]"
                  />
                </div>
                <div className="h-7 relative flex items-center justify-between">
                  <div className="text-black text-xl">{recommendations[mobileSlide].name}</div>
                  <div className="text-black text-xs">{recommendations[mobileSlide].stock} Left</div>
                </div>
                <div className="text-black">
                  <span className="text-xs">For </span>
                  <span className="text-sm">{recommendations[mobileSlide].model}</span>
                </div>
              </div>
              <a 
                href={`https://wa.me/254719899757?text=Hi, I'd like to order ${encodeURIComponent(recommendations[mobileSlide].name)} for ${encodeURIComponent(recommendations[mobileSlide].model)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 px-6 py-3 bg-white rounded-[100px] outline outline-1 outline-offset-[-1px] outline-blue-800 flex justify-center items-center gap-2.5 hover:bg-[#0238A5] hover:text-white transition-colors"
              >
                <div className="text-lg leading-5">ORDER NOW</div>
              </a>
            </div>

            {/* Right Arrow */}
            <button
              className="flex-shrink-0 w-10 h-10 rounded-full border-2 border-gray-300 flex justify-center items-center hover:border-[#0238A5] hover:bg-[#0238A5] hover:text-white transition-all"
              onClick={nextMobileSlide}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}