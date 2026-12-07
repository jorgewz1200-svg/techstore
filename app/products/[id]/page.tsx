async function getProduct(
  id: string
) {
  const response =
    await fetch(
      `https://fakestoreapi.com/products/${id}`
    );

  return response.json();
}

export default async function ProductPage(
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  const { id } =
    await params;

  const product =
    await getProduct(id);

  return (
    <div>
      <img
        src={product.image}
        alt={product.title}
        className="h-60"
      />

      <h1 className="text-3xl font-bold">
        {product.title}
      </h1>

      <p>
        {product.description}
      </p>

      <p>
        ${product.price}
      </p>
    </div>
  );
}async function getProduct(
  id: string
) {
  const response =
    await fetch(
      `https://fakestoreapi.com/products/${id}`
    );

  return response.json();
}

export default async function ProductPage(
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  const { id } =
    await params;

  const product =
    await getProduct(id);

  return (
    <div>
      <img
        src={product.image}
        alt={product.title}
        className="h-60"
      />

      <h1 className="text-3xl font-bold">
        {product.title}
      </h1>

      <p>
        {product.description}
      </p>

      <p>
        ${product.price}
      </p>
    </div>
  );
}