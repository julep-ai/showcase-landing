import Link from 'next/link';
import { Github, Twitter, MessageSquare, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 mt-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src="/julep.svg" alt="Julep" className="h-8 w-auto" />
            </div>
            <p className="text-gray-600 mb-4">
              Ship reliable AI agents at scale with our powerful platform 
              and comprehensive toolkit.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://github.com/julep-ai" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-[#43807F] transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="https://twitter.com/julep_ai" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-[#43807F] transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="https://discord.gg/g97Uftd9" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-[#43807F] transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="https://docs.julep.ai" 
                  target="_blank"
                  className="text-gray-600 hover:text-[#43807F] transition-colors"
                >
                  Documentation
                </Link>
              </li>
              <li>
                <Link 
                  href="https://docs.julep.ai/tutorials" 
                  target="_blank"
                  className="text-gray-600 hover:text-[#43807F] transition-colors"
                >
                  Tutorials
                </Link>
              </li>
              <li>
                <Link 
                  href="https://github.com/julep-ai/julep" 
                  target="_blank"
                  className="text-gray-600 hover:text-[#43807F] transition-colors"
                >
                  GitHub
                </Link>
              </li>
              <li>
                <Link 
                  href="https://docs.julep.ai/api" 
                  target="_blank"
                  className="text-gray-600 hover:text-[#43807F] transition-colors"
                >
                  API Reference
                </Link>
              </li>
            </ul>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="https://dashboard.julep.ai" 
                  target="_blank"
                  className="text-gray-600 hover:text-[#43807F] transition-colors"
                >
                  Dashboard
                </Link>
              </li>
              
              <li>
                <Link 
                  href="https://blog.julep.ai" 
                  target="_blank"
                  className="text-gray-600 hover:text-[#43807F] transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link 
                  href="mailto:support@julep.ai"
                  className="text-gray-400 hover:text-[#43807F] transition-colors inline-flex items-center gap-1"
                >
                  Contact
                  <Mail className="w-4 h-4" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-600">
              © {new Date().getFullYear()} Julep AI. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm">
              <Link 
                href="https://julep.ai/privacy" 
                target="_blank"
                className="text-gray-600 hover:text-[#43807F] transition-colors"
              >
                Privacy
              </Link>
              <Link 
                href="https://julep.ai/terms" 
                target="_blank"
                className="text-gray-600 hover:text-[#43807F] transition-colors"
              >
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}