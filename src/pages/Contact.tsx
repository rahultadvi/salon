import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading title="Get In Touch" subtitle="Contact Us" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { icon: Phone, title: 'Call Us', detail: '+1 (555) 123-4567', sub: 'Mon-Sat 9am-8pm' },
                { icon: Mail, title: 'Email Us', detail: 'hello@royalglow.com', sub: '24/7 Support' },
                { icon: MapPin, title: 'Visit Us', detail: '123 Luxury Lane', sub: 'Beverly Hills, CA 90210' },
                { icon: Clock, title: 'Hours', detail: 'Mon-Sat: 9am-8pm', sub: 'Sun: Closed' },
              ].map((item, i) => (
                <div key={i} className="glass-card p-6 flex items-start space-x-4">
                  <div className="w-12 h-12 bg-luxury-gold/10 rounded-lg flex items-center justify-center shrink-0">
                    <item.icon className="w-6 h-6 text-luxury-gold" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">{item.title}</h4>
                    <p className="text-gray-300 text-sm">{item.detail}</p>
                    <p className="text-gray-500 text-xs mt-1">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="rounded-2xl overflow-hidden h-80 border border-white/10 relative group">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3303.953589417409!2d-118.40283832345678!3d34.06892101678901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147ab%3A0xd6c7c379fdad8121!2sBeverly%20Hills%2C%20CA%2090210!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }}
                allowFullScreen
                loading="lazy"
              ></iframe>
              <div className="absolute inset-0 bg-luxury-gold/5 pointer-events-none group-hover:bg-transparent transition-colors" />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-10"
          >
            <h3 className="text-2xl font-serif font-bold text-white mb-8">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-gray-400 font-medium">Full Name</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-luxury-gold transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400 font-medium">Email Address</label>
                  <input
                    required
                    type="email"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-luxury-gold transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-luxury-gold transition-colors appearance-none">
                  <option className="bg-luxury-black">General Inquiry</option>
                  <option className="bg-luxury-black">Booking Question</option>
                  <option className="bg-luxury-black">Feedback</option>
                  <option className="bg-luxury-black">Partnership</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium">Message</label>
                <textarea
                  required
                  rows={6}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-luxury-gold transition-colors resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button type="submit" className="btn-gold w-full flex items-center justify-center">
                Send Message
                <Send className="ml-2 w-5 h-5" />
              </button>
            </form>

            <div className="mt-12 pt-8 border-t border-white/10 text-center">
              <p className="text-gray-500 text-sm mb-4">Prefer WhatsApp?</p>
              <a 
                href="https://wa.me/1234567890" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center text-luxury-gold font-bold hover:underline"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Chat with our concierge
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
