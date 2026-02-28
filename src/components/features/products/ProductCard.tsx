import type { Product } from '../../../types';
import { Card } from '../../shared/Card';
import { Image } from '../../shared/Image';
import { ProductFooter } from './ProductFooter';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
  quantity: number;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
}

export const ProductCard = ({ product, quantity, onAddToCart, onUpdateQuantity }: ProductCardProps) => {
  return (
    <Card 
      footer={
        <ProductFooter
          price={product.price}
          inStock={product.inStock}
          quantity={quantity}
          productId={product.id}
          onAddToCart={() => onAddToCart(product)}
          onUpdateQuantity={onUpdateQuantity}
        />
      }
      className={`product-card ${!product.inStock ? 'out-of-stock' : ''}`}
    >
      <Image src={product.image} alt={product.name} size="medium" />
      <div className="product-details">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-unit">{product.unit}</p>
        <p className="product-description">{product.description}</p>
      </div>
    </Card>
  );
};
