import Link from 'next/link';
import { ExternalLink, Github, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { UseCase } from '@/lib/types';
import { categories } from '@/lib/use-cases';

interface UseCaseCardProps {
  useCase: UseCase;
}

export default function UseCaseCard({ useCase }: UseCaseCardProps) {
  const category = categories[useCase.category];
  
  const statusConfig = {
    'live': {
      icon: CheckCircle,
      text: 'Live',
      className: 'bg-green-50 text-green-700 border-green-200'
    },
    'beta': {
      icon: AlertCircle,
      text: 'Beta',
      className: 'bg-orange-50 text-orange-700 border-orange-200'
    },
    'coming-soon': {
      icon: Clock,
      text: 'Coming Soon',
      className: 'bg-gray-50 text-gray-600 border-gray-200'
    }
  };

  const status = statusConfig[useCase.status];
  const StatusIcon = status.icon;

  const categoryColors = {
    content: 'bg-blue-50 text-blue-700 border-blue-200',
    data: 'bg-green-50 text-green-700 border-green-200',
    automation: 'bg-purple-50 text-purple-700 border-purple-200',
    analysis: 'bg-orange-50 text-orange-700 border-orange-200'
  };

  return (
    <div className="bg-white rounded-xl p-6 flex flex-col h-full shadow-sm hover:shadow-md transition-shadow group border border-gray-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{useCase.icon}</span>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-[#43807F] transition-colors">
              {useCase.title}
            </h3>
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${status.className} mt-1`}>
              <StatusIcon className="w-3 h-3" />
              {status.text}
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-600 mb-4 flex-grow">{useCase.description}</p>

      {/* Category */}
      <div className="mb-4">
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${categoryColors[useCase.category]}`}>
          {category.name}
        </span>
      </div>

      {/* Tech Stack */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-1">
          {useCase.techStack.map((tech, index) => (
            <span 
              key={tech}
              className={`px-2 py-1 rounded text-xs ${
                index === 0 
                  ? 'bg-[#43807F] text-white font-medium' 
                  : 'bg-gray-100 text-gray-700 border border-gray-200'
              }`}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t border-gray-200">
        {useCase.status === 'live' ? (
          <Link
            href={useCase.demoUrl}
            className="flex-1 px-4 py-2 bg-[#43807F] text-white rounded-lg hover:bg-[#366967] transition-all text-center font-medium inline-flex items-center justify-center gap-2 shadow-sm hover:shadow-md"
          >
            Try Demo
            <ExternalLink className="w-4 h-4" />
          </Link>
        ) : (
          <button
            disabled
            className="flex-1 px-4 py-2 bg-gray-100 text-gray-400 rounded-lg cursor-not-allowed text-center font-medium border border-gray-200"
          >
            {useCase.status === 'beta' ? 'Beta Access' : 'Coming Soon'}
          </button>
        )}
        
        {useCase.githubUrl && (
          <a
            href={useCase.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-all inline-flex items-center gap-2 shadow-sm hover:shadow-md"
          >
            <Github className="w-4 h-4" />
            Code
          </a>
        )}
      </div>
    </div>
  );
}