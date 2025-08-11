import { Sparkles, Code2, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden gradient-bg">
      {/* Pattern overlay */}
      <div className="absolute inset-0 pattern-dots opacity-5" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-32">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 border border-teal-200 rounded-full text-sm font-medium mb-8 text-teal-700">
            <Sparkles className="w-4 h-4" />
            <span>Explore AI Agents in Action</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
            Experience AI Agents
            <span className="block gradient-text mt-2">
              Built with Julep
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
            Discover real-world applications powered by Julep's AI platform. 
            From content generation to data analysis, see what's possible with intelligent agents.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="#use-cases"
              className="px-8 py-3 gradient-teal text-white rounded-lg hover:opacity-90 transition-all font-medium inline-flex items-center gap-2 shadow-lg"
            >
              Browse Demos
              <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href="https://docs.julep.ai/tutorials"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium inline-flex items-center gap-2"
            >
              Build Your Own
              <Code2 className="w-5 h-5" />
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mt-20 pt-8 border-t border-gray-200">
            <div>
              <div className="text-3xl sm:text-4xl font-bold gradient-text">1M+</div>
              <div className="text-sm text-gray-600 mt-1">Tasks Executed</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold gradient-text">15</div>
              <div className="text-sm text-gray-600 mt-1">Integrations</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold gradient-text">5min</div>
              <div className="text-sm text-gray-600 mt-1">To Deploy</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold gradient-text">100%</div>
              <div className="text-sm text-gray-600 mt-1">Open Source</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}