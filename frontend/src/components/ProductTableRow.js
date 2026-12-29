import { useState } from "react";
import { NavLink } from "react-router-dom";
import { deleteProductById } from "../services/ApiService";
import { getApiErrorMessage } from "../services/apiError";

export default function ProductTableRow({ id, title, price, quantity, onDeleted }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  async function deleteProduct() {
    if (!window.confirm(`Delete "${title}"?`)) {
      return;
    }
    setIsDeleting(true);
    setError("");
    try {
      await deleteProductById(id);
      onDeleted(id);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Could not delete the product."));
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <tr>
      <th scope="row">{id}</th>
      <td>{title}</td>
      <td>{price}</td>
      <td>{quantity}</td>
      <td>
        <div className="btn-group">
          <NavLink className="btn btn-info" to={`/${id}`}>View</NavLink>
          <NavLink className="btn btn-warning" to={`/${id}/edit`}>Edit</NavLink>
          <button onClick={deleteProduct} className="btn btn-danger" disabled={isDeleting}>Delete</button>
        </div>
        {error && <div className="text-danger small mt-1" role="alert">{error}</div>}
      </td>
    </tr>
  );
}
