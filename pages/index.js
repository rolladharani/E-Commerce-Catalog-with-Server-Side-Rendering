import { prisma } from "../lib/prisma";
import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Home({ products, page, query }) {
  const { data: session } = useSession();

  return (
    <div className="max-w-6xl mx-auto p-6">

      {/* AUTH BUTTON */}
      <div className="flex justify-end mb-4">
        {!session ? (
          <button
            data-testid="signin-button"
            onClick={() => signIn("github")}
            className="border px-4 py-1 rounded"
          >
            Sign In
          </button>
        ) : (
          <button
            data-testid="signout-button"
            onClick={() => signOut()}
            className="border px-4 py-1 rounded"
          >
            Sign Out
          </button>
        )}
      </div>

      <h1 className="text-3xl font-bold mb-6 text-center">
        Product Catalog
      </h1>

      {/* SEARCH */}
      <form className="flex justify-center gap-2 mb-8">
        <input
          name="q"
          defaultValue={query}
          placeholder="Search products..."
          className="border px-4 py-2 rounded w-72"
          data-testid="search-input"
        />
        <button
          className="bg-gray-900 text-white px-5 py-2 rounded"
          data-testid="search-button"
        >
          Search
        </button>
      </form>

      {/* PRODUCTS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            data-testid={`product-card-${product.id}`}
            className="border rounded-lg shadow-sm hover:shadow-md transition bg-white p-4"
          >
            <div className="h-48 bg-gray-100 rounded flex items-center justify-center overflow-hidden">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <h2 className="mt-4 text-lg font-semibold">
              {product.name}
            </h2>

            <p className="text-green-600 font-semibold">
              ₹{product.price}
            </p>

            <div className="mt-4 flex items-center gap-3">
              <Link
                href={`/products/${product.id}`}
                className="text-blue-600 hover:underline"
              >
                View Details
              </Link>

              <button
                data-testid={`add-to-cart-button-${product.id}`}
                className="ml-auto bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center gap-4 mt-10">
        {page > 1 && (
          <Link
            href={`/?page=${page - 1}&q=${query || ""}`}
            className="border px-4 py-2 rounded hover:bg-gray-100"
            data-testid="pagination-prev"
          >
            Previous
          </Link>
        )}

        <span className="px-4 py-2">Page {page}</span>

        <Link
          href={`/?page=${page + 1}&q=${query || ""}`}
          className="border px-4 py-2 rounded hover:bg-gray-100"
          data-testid="pagination-next"
        >
          Next
        </Link>
      </div>
    </div>
  );
}

export async function getServerSideProps(context) {
  const page = Number(context.query.page) || 1;
  const query = context.query.q || "";
  const limit = 3;
  const skip = (page - 1) * limit;

  const products = await prisma.product.findMany({
    where: query
      ? {
          OR: [
            { name: { contains: query, mode: "insensitive" } },
            { description: { contains: query, mode: "insensitive" } },
          ],
        }
      : {},
    skip,
    take: limit,
    orderBy: { createdAt: "desc" },
  });

  return {
    props: {
      page,
      query,
      products: products.map((p) => ({
        ...p,
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      })),
    },
  };
}
