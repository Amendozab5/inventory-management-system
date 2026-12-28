import { useCallback } from "react";
import { getProductById } from "../services/ApiService";
import { useAsyncResource } from "./useAsyncResource";

export function useProduct(id) {
  const loadProduct = useCallback(() => getProductById(id), [id]);
  const { data: product, isLoading, error, reload } =
    useAsyncResource(loadProduct, "Could not load the product.");

  return { product, isLoading, error, reload };
}
