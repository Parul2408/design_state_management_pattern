import { FaMoneyBillWave } from 'react-icons/fa';
import { IconButton } from '../../shared/IconButton';
import { FiArrowLeft } from 'react-icons/fi';

interface CheckoutProps {
  user: { name: string; email: string } | null;
  mockTotal: number;
  deliveryFee: number;
  finalTotal: number;
  onBack: () => void;
  onPlaceOrder: () => void;
  orderPlaced: boolean;
}

export const Checkout = ({ user, mockTotal, deliveryFee, finalTotal, onBack, onPlaceOrder, orderPlaced }: CheckoutProps) => {
  if (orderPlaced) {
    return (
      <div className="success-message">
        <div className="success-icon">✅</div>
        <h1>Order Placed Successfully!</h1>
        <p>Thank you for your order, {user?.name}!</p>
        <p>Your order will be delivered within 10 minutes.</p>
        <p className="redirect-text">Redirecting to home page...</p>
      </div>
    );
  }

  return (
    <>
      <div className="checkout-header">
        <IconButton
          icon={<FiArrowLeft />}
          text="Back to Cart"
          onClick={onBack}
          className="back-link"
          variant="link"
        />
        <h1>Checkout</h1>
      </div>
      <div className="checkout-content">
        <div className="checkout-section">
          <h2>Delivery Address</h2>
          {user ? (
            <div className="address-box">
              <p><strong>{user.name}</strong></p>
              <p>{user.email}</p>
              <p>123 Demo Street, Bangalore - 560001</p>
            </div>
          ) : (
            <div className="login-prompt">
              <p>Please login to continue with checkout</p>
            </div>
          )}
        </div>
        <div className="checkout-section">
          <h2>Payment Method</h2>
          <div className="payment-option">
            <input type="radio" id="cod" name="payment" defaultChecked />
            <label htmlFor="cod"><FaMoneyBillWave style={{ marginRight: 6, verticalAlign: 'middle' }} />Cash on Delivery</label>
          </div>
        </div>
        <div className="checkout-section">
          <h2>Order Summary</h2>
          <div className="order-details">
            <div className="detail-row">
              <span>Subtotal:</span>
              <span>₹{mockTotal}</span>
            </div>
            <div className="detail-row">
              <span>Delivery Fee:</span>
              <span>₹{deliveryFee}</span>
            </div>
            <div className="detail-row total-row">
              <span>Total Amount:</span>
              <span>₹{finalTotal}</span>
            </div>
          </div>
          <button 
            onClick={onPlaceOrder}
            className="place-order-btn"
            disabled={!user}
          >
            Place Order
          </button>
        </div>
      </div>
    </>
  );
};
