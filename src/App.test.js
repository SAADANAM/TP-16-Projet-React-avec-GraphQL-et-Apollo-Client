import { render, screen } from '@testing-library/react';
import App from './App';

test('renders application title by saad anam', () => {
  render(<App />);
  const linkElement = screen.getByText(/Gestion de Comptes Bancaires/i);
  expect(linkElement).toBeInTheDocument();
});
