import { render, screen } from '@testing-library/react';
import App from './App';

test('checks whether h1 and h2 tags exist', () => {
  render(<App />);

  const h1Element = screen.getByRole('heading', { level: 1 });
  const h2Element = screen.getByRole('heading', { level: 2 });

  expect(h1Element).toBeInTheDocument();
  expect(h2Element).toBeInTheDocument();
});