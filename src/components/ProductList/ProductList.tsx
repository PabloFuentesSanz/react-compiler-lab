import { useState } from "react";
import ProductCard from "../ProductCard/ProductCard";
import ProductFilters from "../ProductFilters/ProductFilters";
import "./ProductList.css";
import type { FilterOptions, Product } from "../../types/Product";

interface ProductListProps {
  products: Product[];
}

// VERSIÓN SIN OPTIMIZAR - Demuestra los 3 problemas de rendimiento
function ProductList({ products }: ProductListProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    category: "Todos",
    minPrice: 0,
    maxPrice: 100,
    searchTerm: "",
  });

  const [cart, setCart] = useState<Record<string, number>>({});

  //PROBLEMA 1: Esta función se ejecuta en CADA render
  // Incluso cuando los filtros no han cambiado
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

  const filteredProducts = filterProducts(products, filters);

  // PROBLEMA 2: Nueva función en cada render
  // Cuando ProductList se re-renderiza (ej: cambio de filtros o carrito),
  // se crea una nueva referencia de handleAddToCart.
  // Esto provoca que TODOS los ProductCard se re-rendericen
  // porque reciben una prop diferente (aunque funcionalmente sea igual)
  // AHORA SÍ puedes verlo: al añadir al carrito, TODOS los ProductCard se re-renderizan
  // Abre React Scan y haz click en "Añadir" - verás que TODOS se iluminan
  const handleAddToCart = (productId: string) => {
    console.log(`[ProductList] Añadiendo producto ${productId} al carrito`);
    setCart((prevCart) => ({
      ...prevCart,
      [productId]: (prevCart[productId] || 0) + 1,
    }));
  };

  // PROBLEMA 3: Nueva función en cada render
  // Provoca re-render de ProductFilters innecesariamente
  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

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
            Carrito: {totalItems} {totalItems === 1 ? "item" : "items"}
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
