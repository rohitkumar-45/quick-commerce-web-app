# Quick Commerce Web App

A modern, fast, and responsive quick commerce frontend application built with Next.js, React, TypeScript, and Tailwind CSS.

## 🎯 Features

- **Product Catalog**: Browse a wide variety of products across multiple categories
- **Search & Filter**: Search products by name and filter by categories
- **Shopping Cart**: Add/remove items, manage quantities, and view total price
- **Responsive Design**: Fully responsive layout works on mobile, tablet, and desktop
- **Real-time Updates**: Instant cart updates with Zustand state management
- **Modern UI**: Clean and intuitive interface with smooth animations
- **Quick Actions**: Fast checkout and order placement

## 📦 Product Categories

- **Vegetables**: Fresh tomatoes, carrots, broccoli, and more
- **Fruits**: Apples, bananas, oranges, and more
- **Bakery**: Bread, croissants, and baked goods
- **Dairy**: Milk, cheese, yogurt, eggs, and more

## 🛠️ Tech Stack

- **Frontend Framework**: Next.js 14
- **UI Library**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Build Tool**: Next.js built-in

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/rohitkumar-45/quick-commerce-web-app.git
cd quick-commerce-web-app
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## 🏗️ Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Header with search
│   ├── ProductCard.tsx     # Product display component
│   └── CartSidebar.tsx     # Shopping cart sidebar
├── lib/
│   └── api.ts              # API & mock data
└── store/
    └── cartStore.ts        # Zustand cart store
```

## 📱 Features Breakdown

### Header Component
- Logo and branding
- Search bar for product search
- Cart button with item counter

### Product Catalog
- Product grid with images (emojis for quick display)
- Product ratings and prices
- Category and stock status
- Add to cart functionality

### Cart Management
- Slide-out cart sidebar
- Add/remove items
- Quantity adjustment
- Real-time price calculation
- Checkout button

### Search & Filter
- Search by product name or description
- Filter by categories
- Real-time results update

## 🎨 Customization

### Adding New Products

Edit `src/lib/api.ts` and add products to the `PRODUCTS` array:

```typescript
{
  id: 13,
  name: 'Product Name',
  price: 100,
  category: 'Category',
  image: '🌟',
  rating: 4.5,
  inStock: true,
  description: 'Product description',
}
```

### Changing Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#3B82F6',
      secondary: '#10B981',
    },
  },
},
```

## 🔧 Build for Production

```bash
npm run build
npm start
```

The production-ready build will be generated in the `.next` directory.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Future Enhancements

- [ ] User authentication
- [ ] Payment integration
- [ ] Order history
- [ ] Wishlist feature
- [ ] Product reviews and ratings
- [ ] Admin dashboard
- [ ] Real API integration
- [ ] Dark mode
- [ ] Multi-language support

## 📄 License

MIT License - feel free to use this project for any purpose.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 👨‍💻 Author

Created by [rohitkumar-45](https://github.com/rohitkumar-45)

## 🙏 Support

If you find this project helpful, please consider giving it a ⭐ Star!
