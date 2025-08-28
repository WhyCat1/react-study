import Product from "./Product";
import productData from "@data/productData";

export default function Catalog() {
  return (
    <main className="catalog">
      <ul className="products">
        {productData.map((product) => (
          <Product key={product.name} {...product} />
        ))}
      </ul>
    </main>
  );
}
