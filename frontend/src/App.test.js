import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./services/ApiService', () => ({
  getProducts: jest.fn(),
  createProduct: jest.fn(),
  getProductById: jest.fn(),
  updateProductById: jest.fn(),
  deleteProductById: jest.fn(),
}));

import { getProducts } from './services/ApiService';

test('shows the navigation and the products returned by the API', async () => {
  getProducts.mockResolvedValue([
    { id: 1, title: 'Amazon Kindle', price: 450, quantity: 50 },
  ]);

  render(<App />);

  expect(screen.getByRole('link', { name: 'Inventory Management System' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Add Product' })).toBeInTheDocument();
  expect(await screen.findByText('Amazon Kindle')).toBeInTheDocument();
  expect(screen.getByText('450')).toBeInTheDocument();
});
