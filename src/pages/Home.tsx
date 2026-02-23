import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, Scissors, Sparkles, Heart, ShieldCheck } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { SERVICES, TESTIMONIALS, PRICING_PLANS } from '../constants';
import { cn } from '../utils';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1920"
            alt="Luxury Salon Interior"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-black via-transparent to-luxury-black" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-luxury-gold tracking-[0.3em] uppercase font-medium mb-6 block"
          >
            Welcome to Excellence
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 leading-tight"
          >
            Unveil Your <br /> <span className="gold-text">Royal Glow</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Experience premium beauty and grooming services tailored to your unique style. Where luxury meets artistry.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link to="/booking" className="btn-gold w-full sm:w-auto flex items-center justify-center group">
              Book Appointment
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/services" className="btn-outline-gold w-full sm:w-auto">
              View Services
            </Link>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-4xl px-4 hidden lg:block">
          <div className="glass-card grid grid-cols-4 gap-8 p-8">
            {[
              { label: 'Happy Clients', value: '10k+' },
              { label: 'Expert Stylists', value: '25+' },
              { label: 'Years Experience', value: '15+' },
              { label: 'Awards Won', value: '12' },
            ].map((stat, i) => (
              <div key={i} className="text-center border-r border-white/10 last:border-0">
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-xs text-luxury-gold uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-luxury-black">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Signature Services" subtitle="What We Offer" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card group overflow-hidden"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                  <div className="absolute top-4 right-4 bg-luxury-gold text-black font-bold px-4 py-1 rounded-full text-sm">
                    {service.price}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif font-bold text-white mb-3">{service.name}</h3>
                  <p className="text-gray-400 mb-6 line-clamp-2">{service.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center text-sm text-gray-500">
                      <Clock className="w-4 h-4 mr-2" /> {service.duration}
                    </span>
                    <Link to="/booking" className="text-luxury-gold font-semibold flex items-center group/btn">
                      Book <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link to="/services" className="btn-outline-gold">
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Before/After Slider Mockup */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading title="Stunning Transformations" subtitle="Our Results" centered={false} />
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                Witness the magic of our expert stylists. We don't just change your look; we enhance your natural beauty and confidence.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  { icon: Scissors, text: 'Precision Haircuts & Styling' },
                  { icon: Sparkles, text: 'Radiant Skin Treatments' },
                  { icon: Heart, text: 'Personalized Beauty Care' },
                  { icon: ShieldCheck, text: 'Premium Quality Products' },
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-gray-300">
                    <item.icon className="w-6 h-6 text-luxury-gold mr-4" />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
              <Link to="/gallery" className="btn-gold">View Gallery</Link>
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10">
              <div className="absolute inset-0 grid grid-cols-2">
                <div className="relative">
                  <img src="https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800" alt="Before" className="w-full h-full object-cover" />
                  <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Before</div>
                </div>
                <div className="relative">
                  <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800" alt="After" className="w-full h-full object-cover" />
                  <div className="absolute bottom-4 right-4 bg-luxury-gold text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">After</div>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-full bg-luxury-gold shadow-[0_0_15px_rgba(212,175,55,0.8)]" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-luxury-black">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Client Stories" subtitle="Testimonials" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 relative"
              >
                <div className="flex text-luxury-gold mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-gray-300 italic mb-8 leading-relaxed">"{t.content}"</p>
                <div className="flex items-center">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full mr-4 border-2 border-luxury-gold" />
                  <div>
                    <h4 className="text-white font-bold">{t.name}</h4>
                    <p className="text-luxury-gold text-xs uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Highlight */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Luxury Packages" subtitle="Pricing" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRICING_PLANS.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "glass-card p-10 flex flex-col relative overflow-hidden",
                  plan.isPopular && "border-luxury-gold ring-1 ring-luxury-gold"
                )}
              >
                {plan.isPopular && (
                  <div className="absolute top-0 right-0 bg-luxury-gold text-black text-[10px] font-bold uppercase tracking-[0.2em] py-1 px-8 rotate-45 translate-x-[30px] translate-y-[15px]">
                    Popular
                  </div>
                )}
                <h3 className="text-2xl font-serif font-bold text-white mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold gold-text mb-8">{plan.price}</div>
                <ul className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-400 text-sm">
                      <ShieldCheck className="w-4 h-4 text-luxury-gold mr-3 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/booking" className={cn("w-full text-center py-3 rounded-full font-bold transition-all", plan.isPopular ? "btn-gold" : "btn-outline-gold")}>
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Offer Banner */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden gold-gradient p-12 text-center text-black"
          >
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <Scissors className="absolute top-10 left-10 w-32 h-32 rotate-12" />
              <Sparkles className="absolute bottom-10 right-10 w-32 h-32 -rotate-12" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">First Visit Special Offer</h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto font-medium">
              Get <span className="text-3xl font-bold">20% OFF</span> on your first appointment. Experience the luxury you deserve at a special price.
            </p>
            <Link to="/booking" className="bg-black text-white py-4 px-10 rounded-full font-bold hover:bg-gray-900 transition-all inline-block">
              Claim Your Discount
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
