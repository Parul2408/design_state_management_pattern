import './QuantitySelector.css';
import { FiMinus, FiPlus } from 'react-icons/fi';

interface QuantitySelectorProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  minQuantity?: number;
  maxQuantity?: number;
  className?: string;
}

export const QuantitySelector = ({
  quantity,
  onIncrement,
  onDecrement,
  minQuantity = 1,
  maxQuantity = Infinity,
  className = '',
}: QuantitySelectorProps) => {
  return (
    <div className={`quantity-selector ${className}`}>
      <button
        className="quantity-selector-btn"
        onClick={onDecrement}
        disabled={quantity <= minQuantity}
        aria-label="Decrease quantity"
      >
        <FiMinus />
      </button>
      <span className="quantity-selector-display">{quantity}</span>
      <button
        className="quantity-selector-btn"
        onClick={onIncrement}
        disabled={quantity >= maxQuantity}
        aria-label="Increase quantity"
      >
        <FiPlus />
      </button>
    </div>
  );
};
