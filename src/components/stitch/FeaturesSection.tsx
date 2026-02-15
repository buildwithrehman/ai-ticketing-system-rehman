import { Zap, Target, Shield } from 'lucide-react';

export default function FeaturesSection() {
  return (
    <div className="w-full bg-white py-24">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-20">
          
          {/* Card 1: Instant Classification */}
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-14 h-14 bg-[#F3E8FF] rounded-full flex items-center justify-center mb-6 text-[#7C3AED]">
              <Zap className="w-7 h-7 fill-current" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-gray-900">Instant Classification</h3>
            <p className="text-base text-gray-600 leading-relaxed">
              AI analyzes tickets in real-time and categorizes them with 95% accuracy.
            </p>
          </div>

          {/* Card 2: Smart Prioritization */}
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-14 h-14 bg-[#DBEAFE] rounded-full flex items-center justify-center mb-6 text-[#3B82F6]">
              <Target className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-gray-900">Smart Prioritization</h3>
            <p className="text-base text-gray-600 leading-relaxed">
              Automatic priority detection based on urgency, impact, and business rules.
            </p>
          </div>

          {/* Card 3: Duplicate Detection */}
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-14 h-14 bg-[#E0E7FF] rounded-full flex items-center justify-center mb-6 text-[#6366F1]">
              <Shield className="w-7 h-7 fill-current" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-gray-900">Duplicate Detection</h3>
            <p className="text-base text-gray-600 leading-relaxed">
              Identifies similar tickets to prevent redundant work and improve efficiency.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
