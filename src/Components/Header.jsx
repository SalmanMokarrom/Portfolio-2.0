import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Blog', to: '/blog' },
  { label: 'Research', href: '#research' },
  { label: 'About', to: '/about' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const renderLinks = (className) =>
    links.map(({ label, to, href }) =>
      to ? (
        <Link key={label} to={to} onClick={close} className={className}>
          {label}
        </Link>
      ) : (
        <a key={label} href={href} onClick={close} className={className}>
          {label}
        </a>
      )
    );

  return (
    <header className="fixed top-4 md:top-6 left-0 right-0 z-50 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        <nav className="bg-white/90 backdrop-blur-sm border border-gray-200 rounded-3xl md:rounded-full shadow-sm px-5 py-3 md:px-8 md:py-4">
          {/* Desktop */}
          <div className="hidden md:flex items-center justify-center gap-8">
            {renderLinks('text-gray-600 hover:text-gray-900 transition-colors')}
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="md:hidden flex w-full items-center justify-between py-1 text-gray-700"
          >
            <span>Menu</span>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Mobile menu */}
          {open && (
            <div id="mobile-menu" className="md:hidden flex flex-col mt-3 pt-2 border-t border-gray-200">
              {renderLinks('py-3 px-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors')}
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}