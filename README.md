# E-Commerce Shopping Cart Frontend

A modern, feature-rich shopping cart frontend built with Next.js, React, TypeScript, Tailwind CSS, and shadcn/ui.

## ✨ Features

### Shopping Experience
- ✅ **Product Catalog** - Browse 8+ products with categories
- ✅ **Search & Filter** - Real-time search and category filtering
- ✅ **Add to Cart** - Quick add with visual feedback
- ✅ **Cart Management** - Update quantities, remove items, clear cart
- ✅ **Direct Quantity Input** - Type quantity directly
- ✅ **Checkout Flow** - Beautiful checkout dialog with order summary

### User Experience
- ✅ **Multi-User Support** - Switch between different users
- ✅ **Order History** - View all past orders with details
- ✅ **Cart Persistence** - LocalStorage backup for offline access
- ✅ **Toast Notifications** - Rich feedback for all actions
- ✅ **Loading States** - Smooth loading indicators
- ✅ **Error Boundaries** - Graceful error handling
- ✅ **Responsive Design** - Works on all devices

### UI/UX
- ✅ **Modern Design** - Gradient backgrounds and smooth transitions
- ✅ **Tab Navigation** - Products, Cart, and Orders tabs
- ✅ **Product Cards** - Beautiful cards with emoji icons
- ✅ **Empty States** - Helpful messages when cart/orders are empty
- ✅ **Badge Indicators** - Cart item count badge
- ✅ **Hover Effects** - Interactive hover states

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Notifications**: Sonner (toast)
- **State**: React Hooks + LocalStorage

## 🚀 Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## 🔌 API Integration

The frontend connects to the AWS serverless backend API:

**API Endpoint**: `https://nstgiqjulg.execute-api.ap-southeast-1.amazonaws.com/prod/`

### API Configuration

Update the API base URL in `lib/api.ts` if needed:

```typescript
const API_BASE_URL = 'https://your-api-endpoint.amazonaws.com/prod';
```

## 📁 Project Structure

```
e-commerce-frontend/
├── app/
│   ├── page.tsx              # Main page
│   ├── layout.tsx            # Root layout with error boundary
│   └── globals.css           # Global styles
├── components/
│   ├── shopping-cart.tsx     # Main shopping cart component
│   ├── error-boundary.tsx    # Error boundary component
│   └── ui/                   # shadcn/ui components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── badge.tsx
│       ├── dialog.tsx
│       ├── select.tsx
│       ├── tabs.tsx
│       ├── skeleton.tsx
│       └── sonner.tsx
├── lib/
│   ├── api.ts                # API client
│   └── utils.ts              # Utility functions
└── package.json
```

## 🎯 Features in Detail

### Product Catalog
- 8 sample products across multiple categories
- Emoji icons for visual appeal
- Category badges
- Price display
- Quick "Add to Cart" action

### Search & Filter
- Real-time search by product name
- Category dropdown filter
- Clear search button
- Filtered results update instantly

### Shopping Cart
- View all cart items with images
- Increment/decrement quantity buttons
- Direct quantity input field
- Remove individual items
- Clear entire cart
- Real-time subtotal calculation
- Empty state with call-to-action

### Checkout
- Beautiful modal dialog
- Order summary with itemized list
- Total calculation
- Place order action
- Automatic cart clearing after checkout

### Order History
- View all past orders
- Order ID and timestamp
- Itemized order details
- Order status badge
- Total amount per order
- Empty state for new users

### Multi-User Support
- User selector dropdown
- Switch between users instantly
- Separate carts per user
- Separate order history per user
- Data persisted in localStorage

### Cart Persistence
- Automatic localStorage backup
- Survives page refreshes
- Offline access to cart data
- Syncs with API when available

### Error Handling
- Error boundary for React errors
- Toast notifications for API errors
- Graceful fallbacks
- Reload option on critical errors

## 🎨 Customization

### Styling

Tailwind CSS classes can be customized in `tailwind.config.ts`.

### Theme

shadcn/ui theme can be customized in `app/globals.css` by modifying CSS variables:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --secondary: 210 40% 96.1%;
  /* ... more variables */
}
```

### Products

Update products in `components/shopping-cart.tsx`:

```typescript
const SAMPLE_PRODUCTS: Product[] = [
  { 
    productId: 'prod-001', 
    productName: 'Your Product', 
    price: 99.99,
    image: '🎁',
    category: 'Category'
  },
  // Add more products...
];
```

### Users

Add more users in the user selector:

```typescript
<SelectContent>
  <SelectItem value="user-123">User 123</SelectItem>
  <SelectItem value="user-456">User 456</SelectItem>
  <SelectItem value="your-id">Your Name</SelectItem>
</SelectContent>
```

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### AWS Amplify

```bash
npm run build
# Upload .next folder to Amplify
```

### Docker

```bash
docker build -t ecommerce-frontend .
docker run -p 3000:3000 ecommerce-frontend
```

## 📱 Responsive Design

- **Mobile**: Single column layout, touch-friendly buttons
- **Tablet**: Optimized grid layouts
- **Desktop**: Full multi-column experience

## 🔒 Security

- No sensitive data in localStorage
- API calls use HTTPS
- Input validation on quantity fields
- Error messages don't expose system details

## 🎯 Future Enhancements

- Product images from CDN
- Wishlist functionality
- Product reviews and ratings
- Advanced filtering (price range, ratings)
- Sorting options
- Pagination for large catalogs
- Payment integration
- Email notifications
- Real-time inventory updates

## 📄 License

MIT
