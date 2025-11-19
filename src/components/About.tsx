import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, Heart, Leaf, Users } from 'lucide-react';
import { useState, useEffect } from 'react';

const features = [
  {
    icon: Leaf,
    title: 'Sustainable Sourcing',
    description: 'Direct trade relationships with organic coffee farmers worldwide',
  },
  {
    icon: Heart,
    title: 'Crafted with Love',
    description: 'Every cup is made by skilled baristas who are passionate about coffee',
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'A welcoming space for everyone to connect and create',
  },
  {
    icon: Award,
    title: 'Award Winning',
    description: 'Recognized for excellence in coffee quality and customer service',
  },
];

function Counter({ end, duration = 2 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  useEffect(() => {
    if (!inView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);

      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [inView, end, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" className="section-padding bg-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-coffee-500/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold tracking-wide uppercase text-sm">
            Our Story
          </span>
          <h2 className="mt-4 mb-6">Brewing Passion Since 2018</h2>
          <p className="text-lg text-coffee-400 max-w-3xl mx-auto leading-relaxed">
            What started as a dream to create the perfect cup has grown into a
            beloved community hub. We're dedicated to sourcing the finest beans,
            perfecting our craft, and creating a space where everyone feels at home.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {[
            { number: 7, suffix: '+', label: 'Years in Business' },
            { number: 50000, suffix: '+', label: 'Cups Served' },
            { number: 15, suffix: '', label: 'Coffee Origins' },
            { number: 100, suffix: '%', label: 'Satisfaction Rate' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="text-center p-6 bg-cream rounded-2xl"
            >
              <div className="text-4xl md:text-5xl font-display font-bold text-coffee-600 mb-2">
                <Counter end={stat.number} />
                {stat.suffix}
              </div>
              <div className="text-sm text-coffee-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
              className="text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="inline-flex items-center justify-center w-16 h-16 bg-gold/20 rounded-2xl mb-4 group-hover:bg-gold/30 transition-colors"
              >
                <feature.icon className="w-8 h-8 text-coffee-500" />
              </motion.div>
              <h3 className="text-xl font-display font-bold text-coffee-600 mb-2">
                {feature.title}
              </h3>
              <p className="text-coffee-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-20 grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h3 className="text-3xl font-display font-bold text-coffee-600 mb-6">
              Meet Our Master Baristas
            </h3>
            <p className="text-coffee-400 mb-4 leading-relaxed">
              Our team of certified baristas brings decades of combined experience
              and an unwavering passion for coffee. Each member has trained
              extensively in the art of espresso extraction, milk steaming, and
              latte art.
            </p>
            <p className="text-coffee-400 leading-relaxed">
              We believe that great coffee is both a science and an art. That's
              why we're constantly experimenting with new brewing methods,
              perfecting our techniques, and seeking out the world's most
              exceptional beans.
            </p>
          </div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative h-96 bg-gradient-to-br from-coffee-200 to-gold/30 rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 flex items-center justify-center text-coffee-400">
              {/* Placeholder for barista image */}
              <div className="text-center">
                <Users className="w-24 h-24 mx-auto mb-4 opacity-30" />
                <p className="text-sm">Barista Team Photo</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
