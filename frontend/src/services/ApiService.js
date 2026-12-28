import axios from "axios";

const baseURL = (process.env.REACT_APP_API_BASE_URL || "http://localhost:8080").replace(/\/+$/, "");
const api = axios.create({ baseURL, timeout: 10000 });
const PRODUCTS_PATH = "/api/products";

export const getProducts = () =>
  api.get(PRODUCTS_PATH).then((response) => response.data);

export const createProduct = (product) =>
  api.post(PRODUCTS_PATH, product).then((response) => response.data);

export const getProductById = (id) =>
  api.get(`${PRODUCTS_PATH}/${id}`).then((response) => response.data);

export const updateProductById = (id, product) =>
  api.put(`${PRODUCTS_PATH}/${id}`, product).then((response) => response.data);

export const deleteProductById = (id) => api.delete(`${PRODUCTS_PATH}/${id}`);
