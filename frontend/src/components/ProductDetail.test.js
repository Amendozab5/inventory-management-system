import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ProductDetail from './ProductDetail';
import { deleteProductById, getProductById } from '../services/ApiService';

jest.mock('../services/ApiService', () => ({
  getProductById: jest.fn(),
  deleteProductById: jest.fn(),
}));

function renderDetail() {
  return render(
    <MemoryRouter initialEntries={['/7']}>
      <Routes>
        <Route path="/" element={<div>Inventory list</div>} />
        <Route path="/:id" element={<ProductDetail />} />
      </Routes>
    </MemoryRouter>
  );
}

beforeEach(() => {
  jest.clearAllMocks();
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('loads the product from the API and deletes it', async () => {
  const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);
  getProductById.mockResolvedValue({ id: 7, title: 'Monitor 4K', price: 320, quantity: 8 });
  deleteProductById.mockResolvedValue({});

  renderDetail();

  expect(screen.getByRole('status')).toHaveTextContent('Loading product...');
  expect(await screen.findByText('Monitor 4K')).toBeInTheDocument();
  expect(getProductById).toHaveBeenCalledWith('7');
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

  expect(confirmSpy).toHaveBeenCalledWith('Delete "Monitor 4K"?');
  expect(deleteProductById).toHaveBeenCalledWith('7');
  expect(await screen.findByText('Inventory list')).toBeInTheDocument();
});

test('keeps the product when deletion confirmation is cancelled', async () => {
  const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(false);
  getProductById.mockResolvedValue({ id: 7, title: 'Monitor 4K', price: 320, quantity: 8 });

  renderDetail();
  await screen.findByText('Monitor 4K');
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

  expect(confirmSpy).toHaveBeenCalledWith('Delete "Monitor 4K"?');
  expect(deleteProductById).not.toHaveBeenCalled();
  expect(screen.getByText('Monitor 4K')).toBeInTheDocument();
});

test('shows the backend message when the product does not exist', async () => {
  getProductById.mockRejectedValue({
    response: { status: 404, data: { message: 'Product 999999 was not found.' } },
  });

  renderDetail();

  expect(await screen.findByRole('alert')).toHaveTextContent('Product 999999 was not found.');
  await waitFor(() => expect(screen.queryByRole('status')).not.toBeInTheDocument());
  expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument();
});
