import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ErrorAlert } from "./Feedback";
import ProductForm from "./ProductForm";
import { createProduct } from "../services/ApiService";
import { getApiErrorMessage } from "../services/apiError";

export default function CreateProductForm() {
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  async function add(product) {
    setIsSaving(true);
    setError("");
    try {
      const savedProduct = await createProduct(product);
      navigate(`/${savedProduct.id}`);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Could not create the product."));
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div>
      {error && <ErrorAlert message={error} />}
      <ProductForm submitLabel="Add" onSubmit={add} disabled={isSaving} />
    </div>
  );
}
