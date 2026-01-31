import { useEffect, useState } from "react";

export default function CartPage() {
  const [cart, setCart] = useState(null);

  useEffect(() => {
    fetch("/api/cart")
      .then((res) => res.json())
      .then(setCart);
  }, []);

  if (!cart) {
    return <p>Loading...</p>;
  }

  const total = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {cart.items.length === 0 && (
        <p className="text-gray-600">Your cart is empty.</p>
      )}

      {cart.items.map((item) => (
        <div
          key={item.productId}
          data-testid={`cart-item-${item.productId}`}
          className="border rounded p-4 mb-4 flex items-center justify-between"
        >
          <div>
            <p className="font-semibold">{item.product.name}</p>
            <p className="text-gray-600">₹{item.product.price}</p>
          </div>

          <input
            type="number"
            value={item.quantity}
            readOnly
            data-testid={`quantity-input-${item.productId}`}
            className="border px-2 w-16 text-center"
          />

          <button
            data-testid={`remove-item-button-${item.productId}`}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            onClick={async () => {
              const res = await fetch("/api/cart", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ productId: item.productId }),
              });
              setCart(await res.json());
            }}
          >
            Remove
          </button>
        </div>
      ))}

      <p
        data-testid="cart-total"
        className="font-bold text-xl mt-6 text-right"
      >
        Total: ₹{total}
      </p>
    </div>
  );
}
