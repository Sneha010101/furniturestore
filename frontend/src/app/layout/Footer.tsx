import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import NewsletterSection from './SubscribeLetter';

export default function Footer() {
  return (
  <>
  <NewsletterSection/>
    <footer className="bg-[#2b2538] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h2 className="text-4xl font-serif">CK</h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              Pulvinar aenean dignissim porttitor sed risus urna, pretium quis non id.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="hover:text-gray-300 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Information Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Information</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                  About me
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                  My story
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Awards & achievement
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Discover Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Discover</h3>
          </div>

          {/* Locate Us Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Locate Us</h3>
            <div className="space-y-2 text-gray-300 text-sm">
              <p>123 Demo Blvd, Miami, FL 4567,</p>
              <p>United States</p>
              <p className="pt-2">+1 123-456-7890</p>
              <p>mail@example.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2025 clothstore. Powered by clothstore
          </p>
          <div className="flex gap-3">
            <div className="border border-gray-600 rounded px-3 py-1">
              <span className="text-gray-400 text-xs">VISA</span>
            </div>
            <div className="border border-gray-600 rounded px-3 py-1">
              <span className="text-gray-400 text-xs">MASTERCARD</span>
            </div>
            <div className="border border-gray-600 rounded px-3 py-1">
              <span className="text-gray-400 text-xs">AMEX</span>
            </div>
            <div className="border border-gray-600 rounded px-3 py-1">
              <span className="text-gray-400 text-xs">DISCOVER</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}