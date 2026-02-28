
import type { CartItem as CartItemType } from '../../../types';
import { QuantitySelector } from '../../shared/QuantitySelector';
import { IconButton } from '../../shared/IconButton';
import { Card } from '../../shared/Card';
import { Image } from '../../shared/Image';
import { FaTrash } from 'react-icons/fa';
import { Button } from '../../shared/Button';
import './CartItem.css';

interface CartProps {
  children: React.ReactNode;
}

const Cart = ({ children }: CartProps) => <>{children}</>;

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

Cart.Item = function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const { product, quantity } = item;
  const itemTotal = product.price * quantity;
  return (
    <Card className="cart-item">
      <div className="cart-item-content">
        <Image src={product.image} alt={product.name} size="small" />
        <div className="cart-item-details">
          <h4 className="cart-item-name">{product.name}</h4>
          <p className="cart-item-unit">{product.unit}</p>
          <p className="cart-item-price">₹{product.price} each</p>
        </div>
        <div className="cart-item-controls">
          <QuantitySelector
            quantity={quantity}
            onIncrement={() => onUpdateQuantity(product.id, quantity + 1)}
            onDecrement={() => onUpdateQuantity(product.id, quantity - 1)}
          />
          <div className="cart-item-total">₹{itemTotal}</div>
          <IconButton
            icon={<FaTrash />}
            onClick={() => onRemove(product.id)}
            ariaLabel="Remove item"
            variant="danger"
          />
        </div>
      </div>
    </Card>
  );
};

interface CartSummaryProps {
  total: number;
  onCheckout: () => void;
}

Cart.Summary = function CartSummary({ total, onCheckout }: CartSummaryProps) {
  return (
    <div className="cart-summary">
      <h2>Order Summary</h2>
      <div className="summary-row">
        <span>Subtotal:</span>
        <span>₹{total}</span>
      </div>
      <div className="summary-row">
        <span>Delivery Fee:</span>
        <span>₹{total > 500 ? 0 : 40}</span>
      </div>
      <div className="summary-row total">
        <span>Total:</span>
        <span>₹{total + (total > 500 ? 0 : 40)}</span>
      </div>
      <Button
        onClick={onCheckout}
        className="checkout-btn"
        variant="primary"
        size="large"
      >
        Proceed to Checkout
      </Button>
    </div>
  );
};

export { Cart };
