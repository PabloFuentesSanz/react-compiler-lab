import { memo } from "react";
import type { Product } from "../../types/Product";
import "./ProductCard.css";

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: string) => void;
}

// CON React.memo - Solo se re-renderiza si sus props cambian
// Esto evita re-renderizados innecesarios cuando el padre se actualiza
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

// Exportar con React.memo para memoización
export default memo(ProductCard);
