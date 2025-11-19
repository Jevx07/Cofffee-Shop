import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Clock, Phone, Mail, Navigation } from 'lucide-react';

const locationInfo = [
  {
    icon: MapPin,
    title: 'Address',
    content: '123 Coffee Street, Brew City, BC 12345',
    link: 'https://maps.google.com',
  },
  {
    icon: Phone,
    title: 'Phone',
    content: '(555) 123-4567',
    link: 'tel:5551234567',
  },
  {
    icon: Mail,
    title: 'Email',
    content: 'hello@brewhaven.com',
    link: 'mailto:hello@brewhaven.com',
  },
];

const hours = [
  { day: 'Monday - Friday', time: '7:00 AM - 8:00 PM' },
  { day: 'Saturday', time: '8:00 AM - 9:00 PM' },
  { day: 'Sunday', time: '8:00 AM - 7:00 PM' },
];

export default function Location() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="location" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold tracking-wide uppercase text-sm">
            Visit Us
          </span>
          <h2 className="mt-4 mb-6">Find Your Way to Great Coffee</h2>
          <p className="text-lg text-coffee-400 max-w-2xl mx-auto">
            We're located in the heart of the city, ready to welcome you with
            a warm cup and a friendly smile.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-96 lg:h-auto bg-gradient-to-br from-coffee-200 to-gold/30 rounded-3xl overflow-hidden shadow-xl"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-coffee-400">
                <MapPin className="w-24 h-24 mx-auto mb-4 opacity-30" />
                <p className="text-sm">Interactive Map Placeholder</p>
                <p className="text-xs mt-2">Google Maps integration available</p>
              </div>
            </div>
            <motion.a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="absolute bottom-6 right-6 bg-coffee-500 text-cream px-6 py-3 rounded-full font-semibold flex items-center gap-2 shadow-lg hover:bg-coffee-600 transition-colors"
            >
              <Navigation className="w-5 h-5" />
              Get Directions
            </motion.a>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Contact Info */}
            <div className="space-y-4">
              {locationInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.link}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4 p-4 bg-cream rounded-2xl hover:shadow-lg transition-all group"
                >
                  <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-gold/30 transition-colors">
                    <info.icon className="w-6 h-6 text-coffee-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-coffee-600 mb-1">
                      {info.title}
                    </div>
                    <div className="text-coffee-400">{info.content}</div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="bg-gradient-to-br from-coffee-500 to-coffee-600 rounded-2xl p-6 text-white"
            >
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-gold" />
                <h3 className="text-xl font-display font-bold">Opening Hours</h3>
              </div>
              <div className="space-y-3">
                {hours.map((schedule, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-white/20 last:border-0"
                  >
                    <span className="font-medium">{schedule.day}</span>
                    <span className="text-gold font-semibold">{schedule.time}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="bg-cream rounded-2xl p-6"
            >
              <h4 className="font-display font-bold text-coffee-600 mb-3">
                Parking & Transit
              </h4>
              <ul className="space-y-2 text-coffee-400 text-sm">
                <li>• Street parking available</li>
                <li>• Public parking garage 2 blocks away</li>
                <li>• Bus stop directly in front</li>
                <li>• Bike racks available</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
