import { Header } from './Header';
import { Navigation } from './Navigation';
import { BodaLoan } from './BodaLoan';
import { Footer } from './Footer';

interface BodaLoanPageProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export function BodaLoanPage({ onNavigate, currentPage }: BodaLoanPageProps) {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Navigation onNavigate={onNavigate} currentPage={currentPage} />
      <BodaLoan />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
