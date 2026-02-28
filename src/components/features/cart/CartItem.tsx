import type { CartItem as CartItemType } from '../../../types';
import { QuantitySelector } from '../../shared/QuantitySelector';
import { IconButton } from '../../shared/IconButton';
import { Card } from '../../shared/Card';
import { Image } from '../../shared/Image';
import { FaTrash } from 'react-icons/fa';
import './CartItem.css';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export const CartItem = ({ item, onUpdateQuantity, onRemove }: CartItemProps) => {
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
