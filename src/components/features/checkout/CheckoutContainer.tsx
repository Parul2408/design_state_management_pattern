import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../../context/UserContext';
import { PageLayout } from '../../../app/PageLayout';
import { Checkout } from './Checkout';
import './CheckoutContainer.css';

export const CheckoutContainer = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const mockTotal = 450;
  const deliveryFee = mockTotal > 500 ? 0 : 40;
  const finalTotal = mockTotal + deliveryFee;

  const handlePlaceOrder = () => {
    if (!user) {
      alert('Please login to place order');
      return;
    }
    setOrderPlaced(true);
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  const handleBackToCart = () => {
    navigate('/cart');
  };

  return (
    <PageLayout className="checkout-container">
      <Checkout
        user={user}
        mockTotal={mockTotal}
        deliveryFee={deliveryFee}
        finalTotal={finalTotal}
        onBack={handleBackToCart}
        onPlaceOrder={handlePlaceOrder}
        orderPlaced={orderPlaced}
      />
    </PageLayout>
  );
};
