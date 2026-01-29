import { render } from '@testing-library/react';
import App from './App';

test('renders portfolio app', () => {
  const { getByText } = render(<App />);
  const nameElement = getByText(/Oleg Glotov/i);
  expect(nameElement).toBeInTheDocument();
});
