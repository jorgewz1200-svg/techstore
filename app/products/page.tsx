import Link from "next/link";
import { getProducts } from "@/services/products";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <main>
      <h1 className="text-4xl font-bold mb-6">
        Productos
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product: any) => (
          <div
            key={product.id}
            className="border rounded-lg p-4 shadow hover:shadow-lg transition"
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-40 mx-auto object-contain"
            />

            <h2 className="font-semibold mt-4 line-clamp-2">
              {product.title}
            </h2>

            <p className="text-green-600 font-bold mt-2">
              ${product.price}
            </p>

            <Link
              href={`/products/${product.id}`}
              className="inline-block mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Ver detalle
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}