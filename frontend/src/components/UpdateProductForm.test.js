import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import UpdateProductForm from './UpdateProductForm';
import { getProductById, updateProductById } from '../services/ApiService';

jest.mock('../services/ApiService', () => ({
  getProductById: jest.fn(),
  updateProductById: jest.fn(),
}));

beforeEach(() => {
  jest.clearAllMocks();
});

test('loads the selected product, updates it and navigates to the detail view', async () => {
  getProductById.mockResolvedValue({ id: 7, title: 'Monitor', price: 300, quantity: 5 });
  updateProductById.mockResolvedValue({ id: 7, title: 'Monitor 4K', price: 320, quantity: 8 });

  render(
    <MemoryRouter initialEntries={['/7/edit']}>
      <Routes>
        <Route path="/:id/edit" element={<UpdateProductForm />} />
        <Route path="/:id" element={<div>Updated detail</div>} />
      </Routes>
    </MemoryRouter>
  );

  expect(screen.getByRole('status')).toHaveTextContent('Loading product...');
  const titleInput = await screen.findByLabelText('Title');
  expect(titleInput).toHaveValue('Monitor');
  expect(screen.getByLabelText('Price')).toHaveValue(300);

  fireEvent.change(titleInput, { target: { value: 'Monitor 4K' } });
  fireEvent.change(screen.getByLabelText('Price'), { target: { value: '320' } });
  fireEvent.change(screen.getByLabelText('Quantity'), { target: { value: '8' } });
  fireEvent.click(screen.getByRole('button', { name: 'Update' }));

  await waitFor(() => expect(updateProductById).toHaveBeenCalledWith('7', {
    title: 'Monitor 4K', price: 320, quantity: 8,
  }));
  expect(await screen.findByText('Updated detail')).toBeInTheDocument();
});

test('keeps the form and shows the server message when saving fails', async () => {
  getProductById.mockResolvedValue({ id: 7, title: 'Monitor', price: 300, quantity: 5 });
  updateProductById.mockRejectedValue({
    response: { data: { fieldErrors: { price: 'Price must be zero or greater.' } } },
  });

  render(
    <MemoryRouter initialEntries={['/7/edit']}>
      <Routes>
        <Route path="/:id/edit" element={<UpdateProductForm />} />
      </Routes>
    </MemoryRouter>
  );

  await screen.findByLabelText('Title');
  fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'Monitor 4K' } });
  fireEvent.click(screen.getByRole('button', { name: 'Update' }));

  expect(await screen.findByRole('alert')).toHaveTextContent('Price must be zero or greater.');
  expect(screen.getByLabelText('Title')).toHaveValue('Monitor 4K');
});
