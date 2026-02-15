import Link from 'next/link';
import HeroSection from './HeroSection';
import FeaturesSection from './FeaturesSection';
import StatsSection from './StatsSection';
import { Github } from 'lucide-react';

export default function LandingUI() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-purple-100">
      
      <HeroSection />

      <main>
        <FeaturesSection />
        <StatsSection />
        
        {/* Footer */}
        <footer className="bg-white border-t border-gray-100 pt-16 pb-12">
           <div className="max-w-7xl mx-auto px-6">
              <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-2 font-bold text-lg">
                  <span className="text-gray-900">AI Ticketing System</span>
                </div>
                <div className="text-sm text-gray-500 font-medium">
                  Built for Hackathon 2026
                </div>
                <div className="flex gap-6">
                  <Link href="https://github.com" className="text-gray-400 hover:text-gray-900 transition-colors">
                    <Github className="w-6 h-6" />
                  </Link>
                </div>
              </div>
           </div>
        </footer>
      </main>
    </div>
  );
}
