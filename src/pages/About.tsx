import React from 'react';
import { motion } from 'motion/react';
import { Heart, Users, Award, MapPin, Calendar, Clock } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const About: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1920" 
            alt="Salon Interior" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-black via-transparent to-luxury-black" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <SectionHeading title="Our Royal Story" subtitle="About Us" />
          <p className="text-gray-300 text-xl max-w-3xl mx-auto leading-relaxed">
            Founded in 2010, Royal Glow Salon has been the sanctuary for those who seek more than just a haircut. We provide an experience of luxury, comfort, and unparalleled artistry.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-luxury-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-serif font-bold text-white mb-8">Crafting Beauty with <span className="gold-text">Passion</span></h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Our mission is to empower individuals by enhancing their natural beauty through expert craftsmanship and premium care. We believe that everyone deserves to feel like royalty.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-luxury-gold/10 rounded-lg flex items-center justify-center">
                    <Heart className="w-6 h-6 text-luxury-gold" />
                  </div>
                  <h4 className="text-white font-bold">Customer First</h4>
                  <p className="text-gray-500 text-sm">Your comfort and satisfaction are our top priorities.</p>
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-luxury-gold/10 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-luxury-gold" />
                  </div>
                  <h4 className="text-white font-bold">Certified Experts</h4>
                  <p className="text-gray-500 text-sm">Our team consists of internationally trained stylists.</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800" 
                alt="Stylist at work" 
                className="rounded-2xl shadow-2xl border border-white/10"
              />
              <div className="absolute -bottom-10 -left-10 glass-card p-8 hidden md:block">
                <div className="text-4xl font-bold gold-text mb-1">15+</div>
                <div className="text-sm text-gray-400 uppercase tracking-widest">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Meet Our Artisans" subtitle="Expert Team" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Alex Rivera', role: 'Master Stylist', img: 'https://i.pravatar.cc/300?u=alex' },
              { name: 'Sofia Blake', role: 'Makeup Artist', img: 'https://i.pravatar.cc/300?u=sofia' },
              { name: 'Marcus Thorne', role: 'Senior Barber', img: 'https://i.pravatar.cc/300?u=marcus' },
              { name: 'Elena Vance', role: 'Skin Specialist', img: 'https://i.pravatar.cc/300?u=elena' },
            ].map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card group overflow-hidden"
              >
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                </div>
                <div className="p-6 text-center">
                  <h4 className="text-xl font-bold text-white mb-1">{member.name}</h4>
                  <p className="text-luxury-gold text-sm uppercase tracking-widest">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
