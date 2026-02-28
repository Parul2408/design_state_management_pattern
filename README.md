# 🛒 Zepto-like Grocery Delivery Demo Application

A comprehensive React + TypeScript grocery delivery application demonstrating **all major state management patterns** in a single, scalable project.

## 🎯 Project Overview

This project is a complete implementation of a Zepto-inspired grocery delivery app, designed to showcase different React state management approaches in real-world scenarios.

## 🚀 Tech Stack

- **React 19** - Latest React with functional components
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Redux Toolkit** - Alternative cart implementation
- **React Router** - Client-side routing
- **MSW (Mock Service Worker)** - API mocking
- **CSS3** - Custom styling with theme support

## 📚 State Management Patterns Demonstrated

### 1. **useState** - Local UI State
- **Location**: `components/shared/SearchBar.tsx`, `components/UserLogin.tsx`, `pages/CheckoutSummaryPage.tsx`
- **Use Case**: Form inputs, search queries, modal states
- **Example**: Search input value management
```typescript
const [searchQuery, setSearchQuery] = useState('');
```

### 2. **Lifting State Up** - Shared State Between Siblings
- **Location**: `pages/ProductListingPage.tsx` with `components/features/products/FilterBar.tsx`
- **Use Case**: Filters shared between FilterBar and product list
- **Benefits**: Centralized filter state, synchronized filtering
```typescript
const [filters, setFilters] = useState<FilterOptions>({...});
<FilterBar filters={filters} onFilterChange={setFilters} />
```

### 3. **useReducer** - Complex State Logic
- **Location**: `store/cartSlice.ts` (Redux logic for cart), `reducer/productFiltersReducer.ts` (filters)
- **Use Case**: Cart operations (add/remove/update/clear)
- **Benefits**: Predictable state updates, centralized logic, easy testing
```typescript
const [cartState, dispatch] = useReducer(cartReducer, initialCartState);
dispatch({ type: 'ADD_TO_CART', payload: product });
```

### 4. **Context API** - Global State Without Prop Drilling
- **Location**: `context/ThemeContext.tsx`, `context/UserContext.tsx`
- **Use Case**: Theme toggle (light/dark), user authentication
- **Benefits**: Avoid prop drilling, global accessibility
```typescript
const { theme, toggleTheme } = useTheme();
const { user, login, logout } = useUser();
```

### 5. **Redux Toolkit** - Scalable Global State (Alternative)
- **Location**: `store/cartSlice.ts`, `store/productSlice.ts`
- **Use Case**: Alternative cart implementation
- **Benefits**: DevTools, time-travel debugging, middleware support
```typescript
dispatch(addToCart(product));
const cart = useAppSelector(state => state.cart);
```

## 📁 Project Structure

```
src/
├── types/
│   └── index.ts                 # TypeScript type definitions
├── mocks/
│   ├── data.ts                  # Mock grocery products
│   ├── handlers.ts              # MSW API handlers
│   └── browser.ts               # MSW browser setup
├── context/
│   ├── ThemeContext.tsx         # Theme state (Context API)
│   └── UserContext.tsx          # User authentication (Context API)
├── reducer/
│   └── productFiltersReducer.ts # Product filters reducer logic (useReducer)
├── store/
│   ├── store.ts                 # Redux store configuration
│   ├── cartSlice.ts             # Redux cart slice (cart logic)
│   ├── productSlice.ts          # Redux product slice
│   └── hooks.ts                 # Typed Redux hooks
├── components/
│   ├── features/
│   │   ├── cart/
│   │   │   ├── CartContainer.tsx      # Cart container component
│   │   │   └── CartItem.tsx           # Cart item with controls
│   │   ├── checkout/
│   │   │   └── CheckoutContainer.tsx  # Checkout container
│   │   └── products/
│   │       ├── FilterBar.tsx          # Filters with lifted state
│   │       ├── ProductCard.tsx        # Product display component
│   │       ├── ProductFooter.tsx      # Product footer
│   │       └── ProductListingContainer.tsx # Product listing container
│   ├── shared/
│   │   ├── Button.tsx                 # Reusable button
│   │   ├── Card.tsx                   # Reusable card
│   │   ├── IconButton.tsx             # Icon button
│   │   ├── Image.tsx                  # Image component
│   │   ├── QuantitySelector.tsx       # Quantity selector
│   │   ├── SearchBar.tsx              # Search with local state
│   │   ├── Select.tsx                 # Select dropdown
│   │   └── ToggleButton.tsx           # Theme toggle button
│   └── UserLogin.tsx                  # Login form
├── pages/
│   ├── ProductListingPage.tsx         # Main product catalog
│   ├── CartPage.tsx                   # Shopping cart
│   └── CheckoutSummaryPage.tsx        # Order summary
├── app/
│   ├── AppContent.tsx                 # App content wrapper
│   ├── AppRoutes.tsx                  # App routes
│   ├── ErrorBoundary.tsx              # Error boundary
│   └── PageLayout.tsx                 # Page layout
├── hooks/
│   └── useTheme.ts                    # Custom theme hook
├── App.tsx                            # Main app with providers
└── main.tsx                           # Entry point with MSW
```

## 🎨 Features

### Pages
1. **Product Listing Page**
   - Browse 12 grocery products
   - Search by product name
   - Filter by category
   - Toggle in-stock only
   - Sort by name/price
   - Add products to cart

2. **Cart Page**
   - View cart items
   - Update quantities
   - Remove items
   - See total price
   - Delivery fee calculation
   - Clear entire cart

3. **Checkout Summary Page**
   - Order summary
   - Delivery address
   - Payment method selection
   - User authentication check
   - Order confirmation

### Global Features
- **Theme Toggle**: Switch between light and dark modes
- **User Login**: Simple authentication with name/email
- **Responsive Design**: Works on desktop and mobile
- **Mock API**: MSW provides realistic API simulation

## 🏃 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone and install dependencies:
```bash
cd demo-application
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser:
```
http://localhost:5173
```

### Build for Production
```bash
npm run build
npm run preview
```

## 🧪 State Management Comparison

| Pattern | Best For | Complexity | Scope | DevTools |
|---------|----------|------------|-------|----------|
| **useState** | Simple local state | ⭐ | Component | ❌ |
| **Lifting State Up** | Sibling communication | ⭐⭐ | Parent-Child | ❌ |
| **useReducer** | Complex local logic | ⭐⭐⭐ | Component/Page | ❌ |
| **Context API** | Global simple state | ⭐⭐ | Application | ❌ |
| **Redux Toolkit** | Global complex state | ⭐⭐⭐⭐ | Application | ✅ |

## 🎓 Learning Objectives

This project teaches:

1. **When to use each state pattern**
2. **How to structure a scalable React app**
3. **TypeScript best practices**
4. **Mock API setup with MSW**
5. **Theme implementation**
6. **Authentication patterns**
7. **Component composition**
8. **Clean code architecture**

## 📝 Key Code Examples

### Adding to Cart (useReducer)
```typescript
const handleAddToCart = (product: Product) => {
  dispatch({ type: 'ADD_TO_CART', payload: product });
};
```

### Theme Toggle (Context API)
```typescript
const { theme, toggleTheme } = useTheme();
<button onClick={toggleTheme}>
  {theme === 'light' ? '🌙' : '☀️'}
</button>
```

### Product Filtering (Lifting State Up)
```typescript
const [filters, setFilters] = useState<FilterOptions>({
  category: 'All',
  inStockOnly: false,
  sortBy: 'name'
});

<FilterBar 
  filters={filters} 
  onFilterChange={setFilters}
/>
```

## 🎯 Best Practices Demonstrated

- ✅ Functional components only
- ✅ Custom hooks for context
- ✅ TypeScript strict mode
- ✅ Component separation of concerns
- ✅ Props interface definitions
- ✅ CSS custom properties for theming
- ✅ Mock API with realistic delays
- ✅ Responsive design patterns
- ✅ Accessible UI elements

## 🔄 State Flow Diagrams

### Cart State Flow (useReducer)
```
User Action → dispatch(action) → cartSlice (Redux) → new state → UI update
```

### Theme Flow (Context API)
```
ThemeProvider → useTheme() → any component → toggleTheme() → all consumers update
```

## 📦 Dependencies

```json
{
  "react": "^19.2.0",
  "react-router-dom": "^6.x",
  "@reduxjs/toolkit": "^2.x",
  "react-redux": "^9.x",
  "msw": "^2.x"
}
```

## 🚧 Future Enhancements

- [ ] Add Redux DevTools integration demo
- [ ] Implement product detail page
- [ ] Add order history page
- [ ] Integrate real backend API
- [ ] Add unit tests
- [ ] Add E2E tests with Playwright
- [ ] Add loading skeletons
- [ ] Implement wishlist feature
- [ ] Add address management

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [MSW Documentation](https://mswjs.io)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## 👨‍💻 Author

Built with ❤️ as a comprehensive state management learning resource.

## 📄 License

MIT License - feel free to use this for learning purposes!

---

**Happy Learning! 🎉** This project demonstrates that choosing the right state management pattern depends on your use case, not on which is "better."
