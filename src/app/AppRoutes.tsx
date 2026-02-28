import { Routes, Route } from 'react-router-dom';
import { ProductListingPage } from '../pages/ProductListingPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutSummaryPage } from '../pages/CheckoutSummaryPage';
import AppContent from './AppContent';

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<AppContent />}>
        <Route path="/" element={<ProductListingPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutSummaryPage />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;