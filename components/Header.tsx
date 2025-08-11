'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <Link href="/" className="flex items-center gap-3">
            <img src="/julep.svg" alt="Julep" className="h-8 w-auto" />
            <span className="text-xl font-semibold text-gray-900">Showcase</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link 
              href="https://julep.ai" 
              target="_blank"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Julep
            </Link>
            <Link 
              href="https://docs.julep.ai" 
              target="_blank"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Docs
            </Link>
            <Link 
              href="https://github.com/julep-ai" 
              target="_blank"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              GitHub
            </Link>
            <Link 
              href="https://dashboard.julep.ai" 
              target="_blank"
              className="px-4 py-2 gradient-teal text-white font-medium rounded-lg hover:opacity-90 transition-all"
            >
              Dashboard
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-gray-900"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-3">
              <Link 
                href="https://julep.ai" 
                target="_blank"
                className="px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
              >
                Julep
              </Link>
              <Link 
                href="https://docs.julep.ai" 
                target="_blank"
                className="px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
              >
                Docs
              </Link>
              <Link 
                href="https://github.com/julep-ai" 
                target="_blank"
                className="px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
              >
                GitHub
              </Link>
              <Link 
                href="https://dashboard.julep.ai" 
                target="_blank"
                className="mx-4 px-4 py-2 gradient-teal text-white font-medium rounded-lg hover:opacity-90 transition-all text-center"
              >
                Dashboard
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}