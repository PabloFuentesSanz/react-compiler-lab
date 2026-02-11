import type { Product } from "../../types/Product";
import "./ProductCard.css";

interface ProductCardProps {
  product: Product;
  setCart: React.Dispatch<React.SetStateAction<Record<string, number>>>;
}

// React Compiler optimiza este componente automáticamente
// Al recibir setCart (referencia estable), el compilador puede memoizar perfectamente
function ProductCard({ product, setCart }: ProductCardProps) {
  const handleClick = () => {
    console.log(`[ProductCard] Añadiendo producto ${product.id} al carrito`);
    setCart((prevCart) => ({
      ...prevCart,
      [product.id]: (prevCart[product.id] || 0) + 1,
    }));
  };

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
          <button className="product-card__button" onClick={handleClick}>
            Añadir
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
