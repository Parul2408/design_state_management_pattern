import { QuantitySelector } from '../../shared/QuantitySelector';
import { FaShoppingCart } from 'react-icons/fa';

interface ProductFooterProps {
  price: number;
  inStock: boolean;
  quantity: number;
  productId: string;
  onAddToCart: () => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
}

export const ProductFooter = ({
  price,
  inStock,
  quantity,
  productId,
  onAddToCart,
  onUpdateQuantity,
}: ProductFooterProps) => {
  return (
    <div className="product-footer">
      <span className="product-price">₹{price}</span>
      {inStock ? (
        quantity > 0 ? (
          <QuantitySelector
            quantity={quantity}
            onIncrement={() => onUpdateQuantity(productId, quantity + 1)}
            onDecrement={() => onUpdateQuantity(productId, quantity - 1)}
            minQuantity={0}
          />
        ) : (
          <button className="add-to-cart-btn" onClick={onAddToCart}>
            <FaShoppingCart style={{ marginRight: 6, verticalAlign: 'middle' }} /> Add to Cart
          </button>
        )
      ) : (
        <span className="out-of-stock-label">Out of Stock</span>
      )}
    </div>
  );
};
