import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { menuItems } from '../data/menuItems';
import { Leaf, Milk, Wheat } from 'lucide-react';

type Category = 'all' | 'coffee' | 'food' | 'seasonal';

const categories = [
  { id: 'all' as Category, label: 'All Items' },
  { id: 'coffee' as Category, label: 'Coffee' },
  { id: 'food' as Category, label: 'Food' },
  { id: 'seasonal' as Category, label: 'Seasonal' },
];

const dietaryIcons = {
  vegan: Leaf,
  'gluten-free': Wheat,
  'dairy-free': Milk,
  organic: Leaf,
};

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const filteredItems =
    selectedCategory === 'all'
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  return (
    <section id="menu" className="section-padding bg-gradient-to-b from-cream to-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-gold font-semibold tracking-wide uppercase text-sm">
            Our Menu
          </span>
          <h2 className="mt-4 mb-6">Crafted to Perfection</h2>
          <p className="text-lg text-coffee-400 max-w-2xl mx-auto">
            Explore our carefully curated selection of artisan coffee and
            delicious food, made fresh daily with premium ingredients.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                selectedCategory === category.id
                  ? 'bg-coffee-500 text-cream shadow-lg'
                  : 'bg-white text-coffee-600 hover:bg-coffee-50'
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className="card group cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-64 bg-gradient-to-br from-coffee-200 to-gold/30 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-600/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Category Badge */}
                {item.category === 'seasonal' && (
                  <div className="absolute top-4 right-4 px-3 py-1 bg-gold text-white text-xs font-bold rounded-full">
                    SEASONAL
                  </div>
                )}

                {/* Dietary Badges */}
                {item.dietary && item.dietary.length > 0 && (
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    {item.dietary.slice(0, 2).map((diet) => {
                      const Icon = dietaryIcons[diet];
                      return (
                        <div
                          key={diet}
                          className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center"
                          title={diet}
                        >
                          <Icon className="w-4 h-4 text-green-organic" />
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-display font-bold text-coffee-600 group-hover:text-coffee-500 transition-colors">
                    {item.name}
                  </h3>
                  <motion.span
                    className="text-2xl font-bold text-gold"
                    whileHover={{ scale: 1.1 }}
                  >
                    ${item.price.toFixed(2)}
                  </motion.span>
                </div>

                <p className="text-coffee-400 text-sm mb-4 line-clamp-2">
                  {item.description}
                </p>

                {/* Ingredients */}
                {item.ingredients && (
                  <div className="flex flex-wrap gap-2">
                    {item.ingredients.slice(0, 3).map((ingredient, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-1 bg-cream text-coffee-500 rounded"
                      >
                        {ingredient}
                      </span>
                    ))}
                    {item.ingredients.length > 3 && (
                      <span className="text-xs px-2 py-1 bg-cream text-coffee-500 rounded">
                        +{item.ingredients.length - 3} more
                      </span>
                    )}
                  </div>
                )}

                {/* Customizations */}
                {item.customizations && item.customizations.length > 0 && (
                  <div className="mt-3 text-xs text-coffee-400">
                    Customize: {item.customizations.join(', ')}
                  </div>
                )}
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 border-2 border-gold opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            Order Online
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
