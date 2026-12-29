import { useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import Breadcrumbs from "./Breadcrumbs";
import { ErrorAlert, LoadingMessage } from "./Feedback";
import { useProduct } from "../hooks/useProduct";
import { deleteProductById } from "../services/ApiService";
import { getApiErrorMessage } from "../services/apiError";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, isLoading, error, reload } = useProduct(id);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  async function deleteProduct() {
    if (!window.confirm(`Delete "${product.title}"?`)) {
      return;
    }
    setIsDeleting(true);
    setDeleteError("");
    try {
      await deleteProductById(id);
      navigate("/");
    } catch (requestError) {
      setDeleteError(getApiErrorMessage(requestError, "Could not delete the product."));
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div>
      <Breadcrumbs items={[
        { label: "Products", to: "/" },
        { label: String(id) },
      ]} />
      {isLoading && <LoadingMessage>Loading product...</LoadingMessage>}
      {!isLoading && error && <ErrorAlert message={error} onRetry={reload} />}
      {!isLoading && product && (
        <>
          <h4 className="text-center mb-5 mt-5">Product Info: {id}</h4>
          <table className="table">
            <tbody>
              <tr>
                <th scope="row">Title</th>
                <td>{product.title}</td>
              </tr>
              <tr>
                <th scope="row">Price</th>
                <td>{product.price}</td>
              </tr>
              <tr>
                <th scope="row">Quantity</th>
                <td>{product.quantity}</td>
              </tr>
            </tbody>
          </table>
          {deleteError && <ErrorAlert message={deleteError} />}
          <div>
            <div className="row">
              <div className="col-6">
                <NavLink className="btn btn-light" to={`/${id}/edit`}>Edit</NavLink>
              </div>
              <div className="col-6 text-end">
                <button onClick={deleteProduct} className="btn btn-danger pull-right" disabled={isDeleting}>
                  {isDeleting ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
