import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the name and the main sections', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /marco arellano/i })).toBeInTheDocument();
  for (const title of ['About Me', 'Experience', 'Education', 'Projects', 'Contact']) {
    expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument();
  }
});
