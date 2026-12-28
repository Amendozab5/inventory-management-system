import { fireEvent, render, screen } from '@testing-library/react';
import ProductForm from './ProductForm';

test('submits the trimmed title and numeric fields', () => {
  const onSubmit = jest.fn();
  render(<ProductForm submitLabel="Add" onSubmit={onSubmit} />);

  fireEvent.change(screen.getByLabelText('Title'), { target: { value: '  Teclado Mecánico  ' } });
  fireEvent.change(screen.getByLabelText('Price'), { target: { value: '89.50' } });
  fireEvent.change(screen.getByLabelText('Quantity'), { target: { value: '12' } });
  fireEvent.click(screen.getByRole('button', { name: 'Add' }));

  expect(onSubmit).toHaveBeenCalledTimes(1);
  expect(onSubmit).toHaveBeenCalledWith({ title: 'Teclado Mecánico', price: 89.5, quantity: 12 });
});

test('submits through the form event used by the shared component', () => {
  const onSubmit = jest.fn();
  render(<ProductForm submitLabel="Add" onSubmit={onSubmit} />);

  fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'Cable HDMI' } });
  fireEvent.change(screen.getByLabelText('Price'), { target: { value: '10' } });
  fireEvent.change(screen.getByLabelText('Quantity'), { target: { value: '2' } });
  fireEvent.submit(screen.getByRole('button', { name: 'Add' }).closest('form'));

  expect(onSubmit).toHaveBeenCalledTimes(1);
  expect(onSubmit).toHaveBeenCalledWith({ title: 'Cable HDMI', price: 10, quantity: 2 });
});

test('does not submit a negative price', () => {
  const onSubmit = jest.fn();
  render(<ProductForm submitLabel="Add" onSubmit={onSubmit} />);

  fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'Producto' } });
  fireEvent.change(screen.getByLabelText('Price'), { target: { value: '-5' } });
  fireEvent.change(screen.getByLabelText('Quantity'), { target: { value: '1' } });
  fireEvent.click(screen.getByRole('button', { name: 'Add' }));

  expect(onSubmit).not.toHaveBeenCalled();
  expect(screen.getByRole('alert')).toHaveTextContent('Price must be zero or greater.');
});
