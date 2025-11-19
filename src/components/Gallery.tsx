import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

type GalleryCategory = 'all' | 'interior' | 'latte-art' | 'events' | 'products';

const categories = [
  { id: 'all' as GalleryCategory, label: 'All' },
  { id: 'interior' as GalleryCategory, label: 'Interior' },
  { id: 'latte-art' as GalleryCategory, label: 'Latte Art' },
  { id: 'products' as GalleryCategory, label: 'Products' },
  { id: 'events' as GalleryCategory, label: 'Events' },
];

// Placeholder gallery items
const galleryItems = [
  { id: 1, category: 'interior', title: 'Cozy Corner' },
  { id: 2, category: 'latte-art', title: 'Heart Design' },
  { id: 3, category: 'products', title: 'Fresh Pastries' },
  { id: 4, category: 'interior', title: 'Main Seating' },
  { id: 5, category: 'latte-art', title: 'Rosetta' },
  { id: 6, category: 'events', title: 'Coffee Tasting' },
  { id: 7, category: 'products', title: 'Cold Brew' },
  { id: 8, category: 'interior', title: 'Bar Area' },
  { id: 9, category: 'latte-art', title: 'Tulip' },
];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('all');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const filteredItems =
    selectedCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <section id="gallery" className="section-padding bg-gradient-to-b from-white to-cream">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-gold font-semibold tracking-wide uppercase text-sm">
            Gallery
          </span>
          <h2 className="mt-4 mb-6">Moments Worth Sharing</h2>
          <p className="text-lg text-coffee-400 max-w-2xl mx-auto">
            Take a peek inside our coffee haven and see the artistry that goes
            into every cup and every corner.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2 rounded-full font-medium transition-all text-sm ${
                selectedCategory === category.id
                  ? 'bg-coffee-500 text-cream shadow-lg'
                  : 'bg-white text-coffee-600 hover:bg-coffee-50'
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              className="relative aspect-square bg-gradient-to-br from-coffee-200 to-gold/30 rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
            >
              {/* Placeholder Image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <ImageIcon className="w-12 h-12 text-coffee-400/30" />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-600/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <div className="text-white">
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-xs text-cream/80 capitalize">{item.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-coffee-400 mb-4">Follow us on Instagram @brewhaven</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary"
          >
            View More on Instagram
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
