import { useState } from "react";
import ProductCard from "../ProductCard/ProductCard";
import ProductFilters from "../ProductFilters/ProductFilters";
import "./ProductList.css";
import type { FilterOptions, Product } from "../../types/Product";

interface ProductListProps {
  products: Product[];
}

// VERSIÓN CON REACT COMPILER - Memoización automática sin hooks manuales
// React Compiler optimiza automáticamente sin necesidad de useMemo/useCallback/React.memo
function ProductList({ products }: ProductListProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    category: "Todos",
    minPrice: 0,
    maxPrice: 100,
    searchTerm: "",
  });

  const [cart, setCart] = useState<Record<string, number>>({});

  // React Compiler memoiza automáticamente este cálculo
  // Solo se recalcula cuando products o filters cambian
  console.log("[ProductList] Filtrando productos... (operación costosa)");
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      filters.category === "Todos" || product.category === filters.category;
    const matchesPrice =
      product.price >= filters.minPrice && product.price <= filters.maxPrice;
    const matchesSearch =
      filters.searchTerm === "" ||
      product.name.toLowerCase().includes(filters.searchTerm.toLowerCase());

    return matchesCategory && matchesPrice && matchesSearch;
  });

  // React Compiler memoiza automáticamente esta función
  // Mantiene referencia estable sin useCallback
  const handleAddToCart = (productId: string) => {
    console.log(`[ProductList] Añadiendo producto ${productId} al carrito`);
    setCart((prevCart) => ({
      ...prevCart,
      [productId]: (prevCart[productId] || 0) + 1,
    }));
  };

  // React Compiler memoiza automáticamente esta función
  // Mantenemos la comparación de filtros (es lógica de negocio, no optimización)
  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters((prevFilters) => {
      // Comparación superficial: solo actualiza si algo cambió
      if (
        prevFilters.category === newFilters.category &&
        prevFilters.minPrice === newFilters.minPrice &&
        prevFilters.maxPrice === newFilters.maxPrice &&
        prevFilters.searchTerm === newFilters.searchTerm
      ) {
        return prevFilters; // No hay cambios, retorna el mismo objeto
      }
      return newFilters; // Hay cambios, actualiza
    });
  };

  // React Compiler memoiza automáticamente este cálculo
  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="product-list">
      <div className="product-list__header">
        <div>
          <h1 className="product-list__title">Supermercado Online</h1>
          <p className="product-list__subtitle">
            {filteredProducts.length} productos disponibles
          </p>
        </div>
        {totalItems > 0 && (
          <div className="product-list__cart">
            🛒 Carrito: {totalItems} {totalItems === 1 ? "item" : "items"}
          </div>
        )}
      </div>

      <ProductFilters filters={filters} onFilterChange={handleFilterChange} />

      <div className="product-list__grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
