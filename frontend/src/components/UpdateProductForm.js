import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumbs from "./Breadcrumbs";
import { ErrorAlert, LoadingMessage } from "./Feedback";
import ProductForm from "./ProductForm";
import { useProduct } from "../hooks/useProduct";
import { updateProductById } from "../services/ApiService";
import { getApiErrorMessage } from "../services/apiError";

export default function UpdateProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, isLoading, error: loadError, reload } = useProduct(id);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  async function update(values) {
    setIsSaving(true);
    setSaveError("");
    try {
      const updatedProduct = await updateProductById(id, values);
      navigate(`/${updatedProduct.id}`);
    } catch (requestError) {
      setSaveError(getApiErrorMessage(requestError, "Could not update the product."));
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div>
      <Breadcrumbs items={[
        { label: "Products", to: "/" },
        { label: String(id), to: `/${id}` },
        { label: "edit" },
      ]} />
      {isLoading && <LoadingMessage>Loading product...</LoadingMessage>}
      {loadError && <ErrorAlert message={loadError} onRetry={reload} />}
      {product && (
        <>
          {saveError && <ErrorAlert message={saveError} />}
          <ProductForm
            key={product.id}
            initialValues={{
              title: product.title ?? "",
              price: String(product.price ?? ""),
              quantity: String(product.quantity ?? ""),
            }}
            submitLabel="Update"
            onSubmit={update}
            disabled={isSaving}
          />
        </>
      )}
    </div>
  );
}
