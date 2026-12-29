import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ProductList from './ProductList';
import { deleteProductById, getProducts } from '../services/ApiService';

jest.mock('../services/ApiService', () => ({
  getProducts: jest.fn(),
  deleteProductById: jest.fn(),
}));

function renderList() {
  return render(
    <MemoryRouter>
      <ProductList />
    </MemoryRouter>
  );
}

beforeEach(() => {
  jest.clearAllMocks();
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('shows a loading state and then the product list', async () => {
  getProducts.mockResolvedValue([
    { id: 1, title: 'Amazon Kindle', price: 450, quantity: 50 },
    { id: 2, title: 'Apple iPad', price: 950, quantity: 100 },
  ]);

  renderList();

  expect(screen.getByRole('status')).toHaveTextContent('Loading products...');
  expect(await screen.findByText('Amazon Kindle')).toBeInTheDocument();
  expect(screen.getByText('Apple iPad')).toBeInTheDocument();
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

test('removes a product only after the API confirms deletion', async () => {
  const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);
  getProducts.mockResolvedValue([
    { id: 1, title: 'Amazon Kindle', price: 450, quantity: 50 },
  ]);
  deleteProductById.mockResolvedValue({});

  renderList();
  await screen.findByText('Amazon Kindle');
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

  expect(confirmSpy).toHaveBeenCalledWith('Delete "Amazon Kindle"?');
  expect(deleteProductById).toHaveBeenCalledWith(1);
  await waitFor(() => expect(screen.queryByText('Amazon Kindle')).not.toBeInTheDocument());
  expect(screen.getByText('No products found.')).toBeInTheDocument();
});

test('keeps the product when deletion confirmation is cancelled', async () => {
  const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(false);
  getProducts.mockResolvedValue([
    { id: 1, title: 'Amazon Kindle', price: 450, quantity: 50 },
  ]);

  renderList();
  await screen.findByText('Amazon Kindle');
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

  expect(confirmSpy).toHaveBeenCalledWith('Delete "Amazon Kindle"?');
  expect(deleteProductById).not.toHaveBeenCalled();
  expect(screen.getByText('Amazon Kindle')).toBeInTheDocument();
});

test('shows an API error and allows retrying the request', async () => {
  getProducts
    .mockRejectedValueOnce({ response: { data: { message: 'Catalog unavailable.' } } })
    .mockResolvedValueOnce([]);

  renderList();

  expect(await screen.findByRole('alert')).toHaveTextContent('Catalog unavailable.');
  fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
  expect(await screen.findByText('No products found.')).toBeInTheDocument();
  expect(getProducts).toHaveBeenCalledTimes(2);
});
