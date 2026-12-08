import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await prisma.product.findMany({ orderBy: { name: "asc" } });

  return (
    <main>
      <h1>Mockshop</h1>
      <h2>Products</h2>
      {products.length === 0 ? (
        <p>No products yet. Add one using Prisma Studio.</p>
      ) : (
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              {product.name} — ${(product.priceInCents / 100).toFixed(2)}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
