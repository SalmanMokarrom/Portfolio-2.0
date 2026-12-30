
import { Facebook, Linkedin, Github, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', to: '/' },
    { label: 'Projects', to: '/projects' },
    { label: 'Blog', to: '/blog' },
    { label: 'Research', href: '#research' },
  ];

  const moreLinks = [
    { label: 'About', to: '/about' },
    { label: 'Contact', href: '#contact' },
  ];

  const renderLinks = (links) =>
    links.map(({ label, to, href }) => (
      <li key={label}>
        {to ? (
          <Link
            to={to}
            className="hover:text-white transition-colors"
          >
            {label}
          </Link>
        ) : (
          <a
            href={href}
            className="hover:text-white transition-colors"
          >
            {label}
          </a>
        )}
      </li>
    ));

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">

          {/* About */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">About</h3>
            <p className="text-sm leading-relaxed">
              I'm a software engineer passionate about building
              reliable backend systems, scalable applications,
              and intelligent solutions. I enjoy exploring cloud
              technologies, system architecture, and applied AI
              while continuously learning and solving real-world
              engineering challenges.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {renderLinks(quickLinks)}
            </ul>
          </div>

          {/* More Links */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">More</h3>
            <ul className="space-y-2 text-sm">
              {renderLinks(moreLinks)}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Get in Touch</h3>

            <div className="flex items-center gap-2 text-sm">
              <Mail size={16} />
              <a
                href="mailto:salmanmokarrom@gmail.com"
                className="hover:text-white transition-colors"
              >
                salmanmokarrom@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>

              <a
                href="https://linkedin.com/in/salman-mokarrom-a546541a5"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>

              <a
                href="https://github.com/SalmanMokarrom/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center text-sm">
          <p>© {currentYear} Salman. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
