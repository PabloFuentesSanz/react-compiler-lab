import { useState, useMemo, useCallback } from "react";
import ProductCard from "../ProductCard/ProductCard";
import ProductFilters from "../ProductFilters/ProductFilters";
import "./ProductList.css";
import type { FilterOptions, Product } from "../../types/Product";

interface ProductListProps {
  products: Product[];
}

// VERSIÓN OPTIMIZADA - Soluciona los 3 problemas con useMemo, useCallback y React.memo
function ProductList({ products }: ProductListProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    category: "Todos",
    minPrice: 0,
    maxPrice: 100,
    searchTerm: "",
  });

  const [cart, setCart] = useState<Record<string, number>>({});

  // SOLUCIÓN PROBLEMA 1: useMemo para cachear el resultado del filtrado
  // Solo se recalcula cuando products o filters cambian
  const filteredProducts = useMemo(() => {
    console.log("[ProductList] Filtrando productos... (operación costosa)");

    return products.filter((product) => {
      const matchesCategory =
        filters.category === "Todos" || product.category === filters.category;
      const matchesPrice =
        product.price >= filters.minPrice && product.price <= filters.maxPrice;
      const matchesSearch =
        filters.searchTerm === "" ||
        product.name.toLowerCase().includes(filters.searchTerm.toLowerCase());

      return matchesCategory && matchesPrice && matchesSearch;
    });
  }, [products, filters]);

  // SOLUCIÓN PROBLEMA 2: useCallback para mantener la misma referencia de función
  // Solo se crea una nueva función si las dependencias cambian (en este caso, ninguna)
  // Ahora ProductCard memoizado NO se re-renderiza innecesariamente
  const handleAddToCart = useCallback((productId: string) => {
    console.log(`[ProductList] Añadiendo producto ${productId} al carrito`);
    setCart((prevCart) => ({
      ...prevCart,
      [productId]: (prevCart[productId] || 0) + 1,
    }));
  }, []); // Sin dependencias porque usa setCart con función updater

  // SOLUCIÓN PROBLEMA 3: useCallback para handleFilterChange
  // Evita re-renders innecesarios de ProductFilters
  // Además, solo actualiza el estado si los filtros realmente cambiaron
  const handleFilterChange = useCallback((newFilters: FilterOptions) => {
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
  }, []); // Sin dependencias porque setFilters es estable

  // useMemo para cachear el cálculo del total
  const totalItems = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart],
  );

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
