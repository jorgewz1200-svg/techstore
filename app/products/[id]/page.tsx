async function getProduct(id: string) {
  const response = await fetch(
    `https://fakestoreapi.com/products/${id}`
  );

  if (!response.ok) {
    throw new Error("Producto no encontrado");
  }

  return response.json();
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = await getProduct(id);

  return (
    <main className="p-6">
      <img
        src={product.image}
        alt={product.title}
        className="h-60 mx-auto object-contain"
      />

      <h1 className="text-3xl font-bold mt-6">
        {product.title}
      </h1>

      <p className="mt-4">
        {product.description}
      </p>

      <p className="text-2xl font-bold text-green-600 mt-4">
        ${product.price}
      </p>
    </main>
  );
}