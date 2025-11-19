import { Header } from './Header';
import { Navigation } from './Navigation';
import { Accessories } from './Accessories';
import { Footer } from './Footer';

interface AccessoriesPageProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export function AccessoriesPage({ onNavigate, currentPage }: AccessoriesPageProps) {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Navigation onNavigate={onNavigate} currentPage={currentPage} />
      <Accessories />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
