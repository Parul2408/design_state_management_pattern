import { useNavigate } from 'react-router-dom';
import { Cart } from './Cart';
import { PageLayout } from '../../../app/PageLayout';
import { IconButton } from '../../shared/IconButton';
import { FiArrowLeft } from 'react-icons/fi';
import { Button } from '../../shared/Button';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { removeFromCart, updateQuantity } from '../../../store/cartSlice';
import './CartContainer.css';

export const CartContainer = () => {
  const dispatch = useAppDispatch();
  const cartState = useAppSelector((state) => state.cart);
  const navigate = useNavigate();

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    dispatch(updateQuantity({ productId, quantity }));
  };

  const handleRemove = (productId: string) => {
    dispatch(removeFromCart(productId));
  };

  const handleBackToProducts = () => {
    navigate('/');
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };



  return (
    <PageLayout className="cart-container">
      <div className="cart-header">
        <IconButton
          icon={<FiArrowLeft />}
          text="Back to Products"
          onClick={handleBackToProducts}
          className="back-link"
          variant="link"
        />
        <h1>Your Cart</h1>
      </div>

      {cartState.items.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty!</p>
          <Button
            onClick={handleBackToProducts}
            className="shop-btn"
            variant="primary"
          >
            Start Shopping
          </Button>
        </div>
      ) : (
        <div className="cart-content">
          <Cart>
            <div className="cart-items">
              {cartState.items.map(item => (
                <Cart.Item
                  key={item.product.id}
                  item={item}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemove={handleRemove}
                />
              ))}
            </div>
            <Cart.Summary total={cartState.total} onCheckout={handleCheckout} />
          </Cart>
        </div>
      )}
    </PageLayout>
  );
};
