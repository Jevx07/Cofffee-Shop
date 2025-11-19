import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-coffee-50 via-cream to-coffee-100"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Coffee Beans */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-8 h-8 bg-coffee-400 rounded-full opacity-10"
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 20}%`,
            }}
          />
        ))}

        {/* Steam Effect */}
        <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-16 h-32 bg-gradient-to-t from-coffee-300/20 to-transparent rounded-full blur-xl"
              animate={{
                y: [-100, -200],
                opacity: [0.5, 0],
                scale: [1, 1.5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeOut',
                delay: i * 1.3,
              }}
              style={{ left: `${i * 30 - 30}px` }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <motion.div
        className="container-custom relative z-10 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-block px-6 py-2 bg-gold/20 text-coffee-600 rounded-full text-sm font-semibold tracking-wide">
            ☕ ARTISAN COFFEE SINCE 2018
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-6xl md:text-7xl lg:text-8xl font-display font-bold text-coffee-600 mb-6"
        >
          Where Every Cup
          <br />
          <span className="text-gradient">Tells a Story</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-coffee-500 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Experience the perfect blend of passion, craftsmanship, and community
          in every sip. Ethically sourced, expertly roasted, lovingly served.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#menu"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            Explore Our Menu
          </motion.a>
          <motion.a
            href="#about"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary"
          >
            Our Story
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
        >
          {[
            { number: '7+', label: 'Years Brewing' },
            { number: '50K+', label: 'Happy Customers' },
            { number: '100%', label: 'Organic Beans' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              whileHover={{ scale: 1.1 }}
            >
              <div className="text-4xl md:text-5xl font-display font-bold text-coffee-600">
                {stat.number}
              </div>
              <div className="text-sm md:text-base text-coffee-400 mt-2">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-8 h-8 text-coffee-500" />
      </motion.a>
    </section>
  );
}
