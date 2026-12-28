import { getApiErrorMessage } from './apiError';

test('joins the field messages returned by validation', () => {
  const error = {
    response: {
      data: {
        message: 'Validation failed.',
        fieldErrors: { title: 'Title is required.', price: 'Price must be zero or greater.' },
      },
    },
  };

  expect(getApiErrorMessage(error, 'Fallback')).toBe('Title is required. Price must be zero or greater.');
});

test('uses the backend message or the provided fallback', () => {
  expect(getApiErrorMessage({ response: { data: { message: 'Product 9 was not found.' } } }, 'Fallback'))
    .toBe('Product 9 was not found.');
  expect(getApiErrorMessage(new Error('Network Error'), 'Fallback')).toBe('Fallback');
});
