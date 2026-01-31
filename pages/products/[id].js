import { prisma } from "../../lib/prisma";

export default function ProductDetail({ product }) {
  async function addToCart() {
  const res = await fetch("/api/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      productId: product.id,
      quantity: 1,
    }),
  });

  if (res.status === 401) {
    window.location.href = "/api/auth/signin";
  }
}

  return (
    <div className="max-w-4xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-96 object-cover rounded-lg shadow"
      />

      <div>
        <h1
          data-testid="product-name"
          className="text-3xl font-bold"
        >
          {product.name}
        </h1>

        <p
          data-testid="product-description"
          className="mt-4 text-gray-600"
        >
          {product.description}
        </p>

        <p
          data-testid="product-price"
          className="mt-6 text-2xl font-semibold text-green-600"
        >
          ₹{product.price}
        </p>

        <button
  data-testid="add-to-cart-button"
  onClick={addToCart}
  className="mt-6 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
>
  Add to Cart
</button>
      </div>
    </div>
  );
}

export async function getServerSideProps(context) {
  const { id } = context.params;

  const product = await prisma.product.findUnique({
    where: { id },
  });

  if (!product) {
    return { notFound: true };
  }

  return {
    props: {
      product: {
        ...product,
        createdAt: product.createdAt.toISOString(),
        updatedAt: product.updatedAt.toISOString(),
      },
    },
  };
}
