import Link from 'next/link';
import { Sparkles, ArrowRight, LayoutDashboard } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="relative w-full min-h-[900px] bg-gradient-to-b from-[#F3E8FF] to-[#DBEAFE] font-sans selection:bg-purple-200">
      
      {/* Navigation Bar */}
      <nav className="absolute top-0 w-full h-20 bg-white/90 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-[1440px] mx-auto px-6 h-full flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center text-[#7C3AED]">
              <Sparkles className="w-5 h-5 fill-current" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              AI Ticketing System
            </span>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
            <Link 
              href="/submit" 
              className="text-[#7C3AED] font-medium hover:text-[#6D28D9] transition-colors"
            >
              Submit Ticket
            </Link>
            <Link 
              href="/dashboard"
              className="px-5 py-2.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-medium rounded-lg transition-colors shadow-sm"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="max-w-[1440px] mx-auto px-6 pt-32 pb-20 flex flex-col items-center text-center">
        
        {/* Powered By Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#7C3AED] text-white text-sm font-medium rounded-full mb-8 shadow-md hover:shadow-lg transition-shadow cursor-default animate-in fade-in slide-in-from-top-4 duration-700">
          <Sparkles className="w-3.5 h-3.5 fill-current" />
          Powered by Claude AI
        </div>

        {/* Main Headings */}
        <div className="space-y-2 mb-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
          <h1 className="text-[72px] font-bold text-gray-900 leading-[1.1] tracking-tight">
            Intelligent IT Support
          </h1>
          <h1 className="text-[72px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-blue-600 leading-[1.1] tracking-tight pb-2">
            Powered by AI
          </h1>
        </div>

        {/* Subheading */}
        <p className="text-xl text-gray-600 max-w-[600px] leading-relaxed mb-12 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
          Automated ticket classification, priority detection, and intelligent routing to streamline your support workflow.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
          <Link 
            href="/submit"
            className="group h-14 px-8 bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-lg font-medium rounded-xl shadow-lg hover:shadow-purple-300/50 hover:-translate-y-0.5 transition-all flex items-center gap-2"
          >
            Submit New Ticket
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <Link 
            href="/dashboard"
            className="h-14 px-8 bg-white border border-gray-200 hover:border-gray-300 text-gray-900 text-lg font-medium rounded-xl shadow-sm hover:shadow-md hover:bg-gray-50 transition-all flex items-center gap-2"
          >
            <LayoutDashboard className="w-5 h-5 text-gray-500" />
            View Dashboard
          </Link>
        </div>

        {/* Optional: Visual Element below to ground the section */}
        <div className="mt-20 w-full max-w-5xl mx-auto h-[400px] bg-white/40 backdrop-blur-md rounded-t-3xl border border-white/60 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500 relative">
             <div className="absolute inset-0 flex items-center justify-center text-gray-400/50 font-medium text-lg uppercase tracking-widest">
                System Interface Preview
             </div>
             {/* Abstract UI Representation */}
             <div className="p-8 w-full h-full opacity-50 space-y-4">
                <div className="flex gap-4 mb-8">
                   <div className="w-1/4 h-32 bg-white/60 rounded-xl"></div>
                   <div className="w-1/4 h-32 bg-white/60 rounded-xl"></div>
                   <div className="w-1/4 h-32 bg-white/60 rounded-xl"></div>
                   <div className="w-1/4 h-32 bg-white/60 rounded-xl"></div>
                </div>
                <div className="flex gap-8 h-full">
                   <div className="w-2/3 h-full bg-white/60 rounded-xl"></div>
                   <div className="w-1/3 h-full bg-white/60 rounded-xl"></div>
                </div>
             </div>
        </div>

      </div>
    </div>
  );
}
