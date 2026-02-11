import type { Product } from "../../types/Product";
import "./ProductCard.css";

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: string) => void;
}

// React Compiler se encarga de la memoización automáticamente
// Ya no necesitamos React.memo manual
function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-card__image-container">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="product-card__image"
        />
      </div>
      <div className="product-card__content">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__category">{product.category}</p>
        <div className="product-card__footer">
          <span className="product-card__price">
            {product.price.toFixed(2)}€
          </span>
          <button
            className="product-card__button"
            onClick={() => onAddToCart(product.id)}
          >
            Añadir
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
