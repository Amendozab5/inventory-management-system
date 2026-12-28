import { NavLink } from "react-router-dom";
import Breadcrumbs from "./Breadcrumbs";
import { ErrorAlert, LoadingMessage } from "./Feedback";
import ProductTableRow from "./ProductTableRow";
import { useProducts } from "../hooks/useProducts";

export default function ProductList() {
  const { products, isLoading, error, reload, removeProduct } = useProducts();

  return (
    <div>
      <Breadcrumbs items={[{ label: "Products" }]} />
      {isLoading && <LoadingMessage>Loading products...</LoadingMessage>}
      {!isLoading && error && <ErrorAlert message={error} onRetry={reload} />}
      {!isLoading && !error && (
        products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <table className="table table-striped">
            <thead>
              <tr>
                <th scope="col"></th>
                <th scope="col">Title</th>
                <th scope="col">Price</th>
                <th scope="col">Quantity</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <ProductTableRow key={product.id} {...product} onDeleted={removeProduct} />
              ))}
            </tbody>
          </table>
        )
      )}
      <div>
        <NavLink className="btn btn-primary" to="/new">Add Product</NavLink>
      </div>
    </div>
  );
}
