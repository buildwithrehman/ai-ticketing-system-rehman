export default function StatsSection() {
  return (
    <div className="w-full pb-24 bg-white">
      <div className="max-w-[1200px] mx-auto">
        <div className="relative rounded-3xl bg-white/50 backdrop-blur-sm border border-purple-200 overflow-hidden shadow-sm">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-50/50 to-blue-50/50 -z-10"></div>
          
          <div className="p-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
              
              {/* Stat 1 */}
              <div className="px-6 group cursor-default transition-transform duration-300 hover:scale-105">
                <div className="text-[60px] font-bold text-[#7C3AED] mb-2 leading-tight tracking-tight">
                  1000+
                </div>
                <div className="text-base font-medium text-gray-500 uppercase tracking-wider">
                  Tickets Processed
                </div>
              </div>

              {/* Stat 2 */}
              <div className="px-6 group cursor-default transition-transform duration-300 hover:scale-105">
                <div className="text-[60px] font-bold text-[#3B82F6] mb-2 leading-tight tracking-tight">
                  95%
                </div>
                <div className="text-base font-medium text-gray-500 uppercase tracking-wider">
                  Classification Accuracy
                </div>
              </div>

              {/* Stat 3 */}
              <div className="px-6 group cursor-default transition-transform duration-300 hover:scale-105">
                <div className="text-[60px] font-bold text-[#6366F1] mb-2 leading-tight tracking-tight">
                  &lt;2s
                </div>
                <div className="text-base font-medium text-gray-500 uppercase tracking-wider">
                  Average Response Time
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
