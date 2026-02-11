import { memo } from "react";
import type { Category, FilterOptions } from "../../types/Product";
import "./ProductFilters.css";

interface ProductFiltersProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
}

// Configuración estática (fuera del componente)
const CATEGORIES: Array<Category | "Todos"> = [
  "Todos",
  "Frescos",
  "Despensa",
  "Congelados",
  "Bebidas",
  "Limpieza",
];

// CON React.memo - Solo se re-renderiza si filters u onFilterChange cambian
function ProductFilters({ filters, onFilterChange }: ProductFiltersProps) {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({
      ...filters,
      searchTerm: e.target.value,
    });
  };

  const handleCategoryChange = (category: Category | "Todos") => {
    onFilterChange({
      ...filters,
      category,
    });
  };

  return (
    <div className="product-filters">
      <div className="product-filters__search">
        <input
          type="text"
          placeholder="Buscar productos..."
          value={filters.searchTerm}
          onChange={handleSearchChange}
          className="product-filters__search-input"
        />
      </div>

      <div className="product-filters__categories">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            className={`product-filters__category-button ${
              filters.category === category
                ? "product-filters__category-button--active"
                : ""
            }`}
            onClick={() => handleCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}

// Exportar con React.memo para memoización
export default memo(ProductFilters);
