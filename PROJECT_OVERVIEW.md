# ShopHub - E-Commerce Website

## 🎨 Project Overview
**ShopHub** is a modern, beautifully designed e-commerce website built with Next.js 15, React, and Tailwind CSS. The site features a clean, professional UI without gradients, focusing on solid colors and elegant shadows for a polished look.

## ✨ Features

### 🏠 Home Page
- **Hero Section** with compelling call-to-action
- **Statistics Display** (10K+ Products, 50K+ Customers, 4.8 Rating)
- **Features Section** highlighting:
  - Free Shipping (over $50)
  - Secure Payment
  - Quality Products
  - Best Prices
- **Call-to-Action Section** encouraging users to browse products

### 🛍️ Products Page
- **Grid Layout** with responsive design (1-4 columns based on screen size)
- **Product Cards** featuring:
  - High-quality product images with hover zoom effect
  - Category badges
  - 5-star rating display
  - Price with crossed-out original price for discounted items
  - Discount percentage badges (for >10% off)
  - "View Details" and "Add to Cart" buttons
- **Page Header** with product count

### 📱 Product Detail Page
- **Breadcrumb Navigation**
- **Two-Column Layout**:
  - Left: Large product image with thumbnail gallery
  - Right: Complete product information
- **Product Information**:
  - Category badge
  - Title
  - Star rating with review count
  - Description
  - Price with discount display
  - Brand and stock status
  - Action buttons (Add to Cart, Wishlist, Share)
- **Features Icons**: Free Shipping, Secure Payment, Easy Returns
- **Customer Reviews Section** with star ratings
- **QR Code** for mobile sharing
- **Product Meta Information**
- **Tags Display**

### 🧭 Navigation
- **Sticky Header** with:
  - ShopHub logo with shopping bag icon
  - Navigation menu (Home, Products, About, Contact)
  - Action icons (Search, Wishlist, User Profile, Shopping Cart)
  - Mobile-responsive hamburger menu
  - Cart badge showing item count

### 📄 Footer
- **Four-Column Layout**:
  1. Brand section with social media links (Facebook, Twitter, Instagram, LinkedIn)
  2. Quick Links
  3. Customer Service links
  4. Contact Information with icons
- **Copyright Bar** at bottom

## 🎨 Design System

### Colors
- **Primary**: Blue (#2563EB, #3B82F6)
- **Success**: Green (#10B981, #16A34A)
- **Warning**: Orange/Amber (#F59E0B, #D97706)
- **Danger**: Red (#EF4444, #DC2626)
- **Neutral**: Gray scale (#F9FAFB to #111827)
- **No gradients used** - all solid colors for modern, clean aesthetic

### Typography
- **Font**: Geist Sans (primary), Geist Mono (code)
- **Headings**: Bold, varying sizes (text-3xl to text-5xl)
- **Body**: Regular weight, readable line-height

### Components Styling
- **Cards**: White background with shadow-md, hover:shadow-xl
- **Buttons**: Rounded (rounded-lg, rounded-xl) with solid backgrounds
- **Icons**: Lucide React icons for consistency
- **Borders**: Subtle gray borders (border-gray-300)
- **Spacing**: Consistent padding and margins using Tailwind's spacing scale

## 🛠️ Technology Stack

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **QR Codes**: qrcode.react
- **API**: DummyJSON API (https://dummyjson.com/products)

## 📁 Project Structure

```
apifetching/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles
│   │   ├── layout.js            # Root layout with Header & Footer
│   │   ├── page.js              # Home page
│   │   └── Products/
│   │       ├── page.js          # Products listing page
│   │       └── [id]/
│   │           └── page.js      # Individual product page
│   └── Components/
│       ├── Header.jsx           # Navigation header
│       ├── Footer.jsx           # Site footer
│       ├── ProductList.jsx      # Product grid component
│       └── singleProduct.jsx    # Product detail component
├── public/                      # Static assets
├── package.json
└── next.config.mjs
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The application will be available at `http://localhost:3000`

## 📦 Dependencies

```json
{
  "dependencies": {
    "next": "^15.x",
    "react": "^19.x",
    "react-dom": "^19.x",
    "lucide-react": "latest",
    "qrcode.react": "latest",
    "tailwindcss": "latest"
  }
}
```

## 🎯 Key Features Implemented

✅ Fully responsive design (mobile, tablet, desktop)
✅ Server-side rendering with Next.js App Router
✅ Client-side interactivity with React hooks
✅ Error handling for API calls
✅ Loading states
✅ SEO-optimized with metadata
✅ Accessibility features (ARIA labels, semantic HTML)
✅ Modern UI without gradients
✅ Smooth transitions and hover effects
✅ Product filtering and display
✅ QR code generation for product sharing

## 🌐 API Integration

**Data Source**: DummyJSON API
- Products List: `https://dummyjson.com/products`
- Single Product: `https://dummyjson.com/products/{id}`

## 🔮 Future Enhancements

- [ ] Shopping cart functionality
- [ ] User authentication
- [ ] Product search and filtering
- [ ] Wishlist functionality
- [ ] Product reviews submission
- [ ] Payment integration
- [ ] Order tracking
- [ ] Admin dashboard

## 📝 Notes

- All product data is fetched from DummyJSON API
- Images are optimized for web display
- The application follows React and Next.js best practices
- Code is organized for maintainability and scalability
- UI is designed to be clean, modern, and user-friendly

## 👨‍💻 Development

Built with ❤️ using modern web technologies.

---

**Project Name**: ShopHub
**Version**: 1.0.0
**Last Updated**: October 2025
