import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <Scissors className="w-8 h-8 text-luxury-gold" />
              <span className="text-2xl font-serif font-bold gold-text tracking-wider uppercase">
                Royal Glow
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Experience the pinnacle of luxury grooming and beauty treatments. Our expert stylists are dedicated to making you glow.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-luxury-gold hover:text-black transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-luxury-gold hover:text-black transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-luxury-gold hover:text-black transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-gray-400 hover:text-luxury-gold transition-colors">Our Services</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-luxury-gold transition-colors">Gallery</Link></li>
              <li><Link to="/pricing" className="text-gray-400 hover:text-luxury-gold transition-colors">Pricing Plans</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-luxury-gold transition-colors">About Us</Link></li>
              <li><Link to="/booking" className="text-gray-400 hover:text-luxury-gold transition-colors">Book Appointment</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Our Services</h4>
            <ul className="space-y-4">
              <li className="text-gray-400">Hair Styling & Cut</li>
              <li className="text-gray-400">Luxury Facials</li>
              <li className="text-gray-400">Bridal Makeup</li>
              <li className="text-gray-400">Aromatherapy Spa</li>
              <li className="text-gray-400">Beard Grooming</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin className="w-5 h-5 text-luxury-gold shrink-0" />
                <span>123 Luxury Lane, Beverly Hills, CA 90210</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone className="w-5 h-5 text-luxury-gold shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail className="w-5 h-5 text-luxury-gold shrink-0" />
                <span>hello@royalglow.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-gray-500">
          <p>© 2024 Royal Glow Salon. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
