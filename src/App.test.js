import { render, screen } from '@testing-library/react';
import App from './App';

test('renders shopping cart demo header', () => {
  render(<App />);
  const heading = screen.getByText(/shopping cart demo/i);
  expect(heading).toBeInTheDocument();
});
