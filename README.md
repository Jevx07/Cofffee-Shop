# ☕ Brew Haven - Coffee Shop Website

A stunning, modern coffee shop website featuring sophisticated animations, seamless interactions, and an immersive user experience that reflects the warmth and artistry of specialty coffee culture.

![Coffee Shop](https://img.shields.io/badge/Status-Live-success)
![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38bdf8)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12-ff69b4)

## 🌟 Features

### ✨ Sophisticated Animations

- **Parallax scrolling effects** with multiple animated layers
- **Scroll-triggered reveals** using Intersection Observer
- **Floating particles** and coffee bean animations
- **Smooth transitions** powered by Framer Motion
- **Auto-rotating testimonials** carousel
- **Animated counters** that trigger on scroll

### 📱 Fully Responsive Design

- Mobile-first approach (320px+)
- Tablet optimized (768px+)
- Desktop enhanced (1024px+)
- Large screen support (1440px+)

### 🎨 Premium Design System

- Rich coffee-inspired color palette
- Custom Tailwind CSS configuration
- Elegant typography (Playfair Display + Inter)
- Smooth gradients and shadows
- Micro-interactions throughout

### ♿ Accessibility

- WCAG 2.1 Level AA compliant
- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Reduced motion support

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Jevx07/Cofffee-Shop.git
   cd Cofffee-Shop
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
npm run preview
```

## 📂 Project Structure

```
coffee-shop/
├── src/
│   ├── components/          # React components
│   │   ├── Navigation.tsx   # Sticky navigation with mobile menu
│   │   ├── Hero.tsx         # Hero section with parallax
│   │   ├── About.tsx        # About section with counters
│   │   ├── Menu.tsx         # Interactive menu with filters
│   │   ├── Gallery.tsx      # Photo gallery
│   │   ├── Testimonials.tsx # Customer reviews carousel
│   │   ├── Location.tsx     # Location and hours
│   │   └── Footer.tsx       # Footer with newsletter
│   ├── data/                # Data files
│   │   ├── menuItems.ts     # Menu items data
│   │   └── testimonials.ts  # Customer testimonials
│   ├── types/               # TypeScript types
│   │   └── index.ts         # Type definitions
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML template
├── tailwind.config.js       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
└── package.json             # Dependencies
```

## 🛠️ Tech Stack

- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite 7.2.2
- **Styling:** Tailwind CSS v3
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Forms:** React Hook Form
- **Scroll Detection:** React Intersection Observer

## 🎯 Sections

### 1. Hero Section

- Parallax background with floating coffee beans
- Animated steam effects
- Staggered text reveals
- Statistics counters
- Smooth scroll indicator

### 2. Navigation

- Sticky header with scroll effects
- Mobile hamburger menu
- Smooth scroll to sections
- Hover animations

### 3. About Section

- Animated statistics counters
- Feature cards with icons
- Team information
- Scroll-triggered animations

### 4. Menu Section

- Category filtering (Coffee, Food, Seasonal)
- 12 menu items with details
- Dietary information badges
- Hover effects and animations
- Price highlights

### 5. Gallery

- Masonry grid layout
- Category filtering
- Hover effects with overlays
- Instagram integration ready

### 6. Testimonials

- Auto-rotating carousel
- Star ratings with animations
- Manual navigation controls
- Customer reviews

### 7. Location

- Map placeholder (Google Maps ready)
- Contact information
- Operating hours
- Parking and transit info

### 8. Footer

- Newsletter signup form
- Social media links
- Quick navigation
- Scroll-to-top button

## 🎨 Color Palette

```css
--coffee-dark: #2C1810
--coffee-medium: #4A2C2A
--cream: #F5E6D3
--gold: #D4A574
--green: #7C9473
```

## 📝 Customization

### Update Menu Items

Edit `src/data/menuItems.ts` to add/modify menu items:

```typescript
{
  id: 'your-item',
  name: 'Item Name',
  description: 'Description',
  price: 5.99,
  category: 'coffee',
  dietary: ['vegan', 'gluten-free'],
  // ...
}
```

### Update Testimonials

Edit `src/data/testimonials.ts` to add customer reviews.

### Change Colors

Modify `tailwind.config.js` to customize the color scheme.

### Add Images

Place images in the `public/images/` directory and update component references.

## 🔮 Future Enhancements

- [ ] Google Maps API integration
- [ ] Instagram feed integration
- [ ] Online ordering system
- [ ] Reservation booking system
- [ ] Email newsletter integration
- [ ] Payment processing
- [ ] User accounts
- [ ] Loyalty program

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Jevx07**

- GitHub: [@Jevx07](https://github.com/Jevx07)

## 🙏 Acknowledgments

- Design inspiration from modern coffee shop websites
- Icons by [Lucide](https://lucide.dev/)
- Fonts from [Google Fonts](https://fonts.google.com/)

## 📞 Support

For support, please open an issue in the GitHub repository.

---

**Made with ☕ and ❤️**
