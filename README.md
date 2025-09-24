# PureJeevan E-commerce Website

A modern, responsive e-commerce website built with Next.js 15, React 19, TypeScript, and Tailwind CSS.

## Features

- 🛍️ **Product Catalog**: Browse products with filtering and sorting
- 🛒 **Shopping Cart**: Add/remove items with quantity management
- 📱 **Responsive Design**: Mobile-first approach with Tailwind CSS
- 🎨 **Modern UI**: Clean, professional design with smooth animations
- 🔍 **Search & Filter**: Advanced product filtering and search capabilities
- ⚡ **Performance**: Built with Next.js 15 for optimal performance
- 🛡️ **Type Safety**: Full TypeScript support for better development experience

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Context API
- **Images**: Next.js Image Optimization

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd purejeevan
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── cart/              # Shopping cart page
│   ├── products/           # Products listing page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/             # Reusable React components
│   ├── Header.tsx         # Site header with navigation
│   ├── Footer.tsx         # Site footer
│   └── ProductCard.tsx    # Product display component
├── contexts/              # React Context providers
│   └── CartContext.tsx   # Shopping cart state management
├── data/                  # Sample data and mock data
│   └── products.ts        # Product and category data
├── types/                 # TypeScript type definitions
│   └── index.ts          # Product, Cart, User interfaces
└── utils/                 # Utility functions
    └── images.ts         # Image placeholder utilities
```

## Key Components

### Header
- Responsive navigation with mobile menu
- Shopping cart icon with item count
- Search functionality
- User account links

### ProductCard
- Product image with hover effects
- Rating display with stars
- Price with discount indicators
- Add to cart functionality
- Wishlist button

### Cart Management
- Add/remove items
- Quantity adjustment
- Price calculations
- Persistent state across pages

## Features Overview

### Homepage
- Hero section with call-to-action
- Featured products showcase
- Best sellers section
- Newsletter signup
- Trust indicators (shipping, security, etc.)

### Products Page
- Grid/list view toggle
- Advanced filtering (category, price, brand, rating)
- Sorting options
- Responsive product grid
- Search functionality

### Shopping Cart
- Item management (add, remove, update quantity)
- Price calculations with tax and shipping
- Promo code support
- Secure checkout flow

## Customization

### Adding New Products
Edit `src/data/products.ts` to add new products:

```typescript
{
  id: 'unique-id',
  name: 'Product Name',
  description: 'Product description',
  price: 99.99,
  image: 'image-url',
  category: 'Category',
  brand: 'Brand Name',
  rating: 4.5,
  reviewCount: 100,
  inStock: true,
  stockCount: 50,
  // ... other properties
}
```

### Styling
The project uses Tailwind CSS for styling. Customize the design by:
- Modifying Tailwind classes in components
- Adding custom CSS in `src/app/globals.css`
- Extending the Tailwind config in `tailwind.config.js`

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

### Other Platforms
The project can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact the development team or create an issue in the repository.