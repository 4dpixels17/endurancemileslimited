import { Header } from "./Header";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { X } from "lucide-react";
import { useState } from "react";
import heroImage from "figma:asset/a3975c6b62e12accb0aa451530bcc5e7fbcb5f76.png";

interface ServicePageProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const servicePhotos = [
  {
    title: "Motorcycle Workshop",
    image: "https://images.unsplash.com/photo-1636761358783-209512dccd98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwbWVjaGFuaWMlMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NjI5MTQ4NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Mechanic Repairing",
    image: "https://images.unsplash.com/photo-1577801347179-8356c29eb6fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWNoYW5pYyUyMHJlcGFpcmluZyUyMG1vdG9yY3ljbGV8ZW58MXx8fHwxNzYyOTE0ODQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Service Garage",
    image: "https://images.unsplash.com/photo-1594132665437-d2e8fd3c7ed0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwc2VydmljZSUyMGdhcmFnZXxlbnwxfHx8fDE3NjI5MTQ4NDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Maintenance Work",
    image: "https://images.unsplash.com/photo-1762604462279-dc3216efe59b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwbWFpbnRlbmFuY2UlMjB3b3JrfGVufDF8fHx8MTc2MjkxNDg0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Mechanic Tools",
    image: "https://images.unsplash.com/photo-1636761358757-0a616eb9e17e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWNoYW5pYyUyMHRvb2xzJTIwbW90b3JjeWNsZXxlbnwxfHx8fDE3NjI5MTQ4NDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Engine Repair",
    image: "https://images.unsplash.com/photo-1762604462368-aa69fdbb482e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwZW5naW5lJTIwcmVwYWlyfGVufDF8fHx8MTc2MjkxNDg1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Workshop Professional",
    image: "https://images.unsplash.com/photo-1669136048337-5daa3adef7b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwd29ya3Nob3AlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzYyOTE0ODUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Bike Mechanic Working",
    image: "https://images.unsplash.com/photo-1762604462279-dc3216efe59b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWtlJTIwbWVjaGFuaWMlMjB3b3JraW5nfGVufDF8fHx8MTc2MjkxNDg1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Service Technician",
    image: "https://images.unsplash.com/photo-1580287312673-5759d977c592?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwc2VydmljZSUyMHRlY2huaWNpYW58ZW58MXx8fHwxNzYyOTE0ODUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Repair Shop",
    image: "https://images.unsplash.com/photo-1577801337248-38a48f4bf718?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwcmVwYWlyJTIwc2hvcHxlbnwxfHx8fDE3NjI5MTQ4NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Mechanic Fixing Bike",
    image: "https://images.unsplash.com/photo-1762604462465-76720d039e9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWNoYW5pYyUyMGZpeGluZyUyMGJpa2V8ZW58MXx8fHwxNzYyOTE0ODUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Garage Work",
    image: "https://images.unsplash.com/photo-1549636367-13c144c47063?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwZ2FyYWdlJTIwd29ya3xlbnwxfHx8fDE3NjI5MTQ4NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  }
];

export function ServicePage({ onNavigate, currentPage }: ServicePageProps) {
  const [selectedImage, setSelectedImage] = useState<{ image: string; title: string } | null>(null);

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
              className="text-white text-8xl md:text-9xl uppercase tracking-wide text-center -mb-8"
              style={{ 
                fontFamily: "'Anton', sans-serif",
                fontSize: 'clamp(5rem, 10vw, 10rem)'
              }}
            >
              Service Center
            </h1>
          </div>
        </div>
      </div>

      {/* Service Photos Grid */}
      <div className="w-full py-16 bg-white">
        <div className="w-[80%] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {servicePhotos.map((photo, index) => (
              <div key={index} className="flex flex-col gap-4">
                <div 
                  className="h-80 relative bg-zinc-100 rounded-3xl overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => setSelectedImage({ image: photo.image, title: photo.title })}
                >
                  <ImageWithFallback
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 bg-white hover:bg-gray-100 rounded-full p-3 transition-colors z-[101]"
            aria-label="Close"
          >
            <X className="w-6 h-6 text-gray-900" />
          </button>
          <div 
            className="relative max-w-7xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <ImageWithFallback
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}