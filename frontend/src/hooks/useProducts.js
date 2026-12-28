import { useCallback } from "react";
import { getProducts } from "../services/ApiService";
import { useAsyncResource } from "./useAsyncResource";

const EMPTY_PRODUCTS = [];

export function useProducts() {
  const loadProducts = useCallback(
    () => getProducts().then((data) => (Array.isArray(data) ? data : EMPTY_PRODUCTS)),
    []
  );
  const { data: products, setData: setProducts, isLoading, error, reload } =
    useAsyncResource(loadProducts, "Could not load products.", EMPTY_PRODUCTS);

  const removeProduct = useCallback(
    (id) => setProducts((current) => current.filter((product) => product.id !== id)),
    [setProducts]
  );

  return { products, isLoading, error, reload, removeProduct };
}
