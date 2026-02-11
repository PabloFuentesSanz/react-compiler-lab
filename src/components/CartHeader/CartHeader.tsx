interface CartHeaderProps {
  count: number;
}

// Componente separado para el contador del carrito
// Esto evita que ProductList se re-renderice cuando solo cambia el total
function CartHeader({ count }: CartHeaderProps) {
  if (count === 0) return null;

  return (
    <div className="product-list__cart">
      Carrito: {count} {count === 1 ? "item" : "items"}
    </div>
  );
}

export default CartHeader;
