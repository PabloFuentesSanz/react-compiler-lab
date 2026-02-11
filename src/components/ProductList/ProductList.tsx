import { useState } from "react";
import ProductCard from "../ProductCard/ProductCard";
import ProductFilters from "../ProductFilters/ProductFilters";
import CartHeader from "../CartHeader/CartHeader";
import "./ProductList.css";
import type { FilterOptions, Product } from "../../types/Product";

interface ProductListProps {
  products: Product[];
}

// Función PURA fuera del componente - React Compiler la ama
// Al estar fuera, el compilador entiende que si las entradas no cambian,
// la referencia del array resultante tampoco debe cambiar
const filterProducts = (
  products: Product[],
  filters: FilterOptions,
): Product[] => {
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
};

// VERSIÓN OPTIMIZADA PARA REACT COMPILER
// Estrategia: Ayudar al compilador con código puro y referencias estables
function ProductList({ products }: ProductListProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    category: "Todos",
    minPrice: 0,
    maxPrice: 100,
    searchTerm: "",
  });

  const [cart, setCart] = useState<Record<string, number>>({});

  // Función pura externa + compilador = referencia estable automática
  const filteredProducts = filterProducts(products, filters);

  // Comparación de filtros para evitar actualizaciones innecesarias
  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters((prevFilters) => {
      if (
        prevFilters.category === newFilters.category &&
        prevFilters.minPrice === newFilters.minPrice &&
        prevFilters.maxPrice === newFilters.maxPrice &&
        prevFilters.searchTerm === newFilters.searchTerm
      ) {
        return prevFilters;
      }
      return newFilters;
    });
  };

  // Cálculo simple - React Compiler lo memoiza automáticamente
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
        {/* Componente separado - solo se re-renderiza cuando totalItems cambia */}
        <CartHeader count={totalItems} />
      </div>

      <ProductFilters filters={filters} onFilterChange={handleFilterChange} />

      <div className="product-list__grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            // CLAVE: Pasar setCart directamente (referencia 100% estable)
            // El compilador ama esto porque useState garantiza que setCart nunca cambia
            setCart={setCart}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
