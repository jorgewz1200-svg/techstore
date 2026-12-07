import Link from "next/link";

export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-5xl font-bold">
        TechStore
      </h1>

      <p className="mt-4">
        Tienda online de tecnología.
      </p>

      <Link
        href="/products"
        className="bg-blue-600 text-white px-4 py-2 mt-4 inline-block rounded"
      >
        Ver Productos
      </Link>
    </main>
  );
}
