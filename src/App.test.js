import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the dedicated business landing page with about, learn and request quote sections', () => {
  window.history.pushState({}, '', '/business');

  render(<App />);

  expect(screen.getByText(/business studio/i)).toBeInTheDocument();
  expect(screen.getByText(/about/i)).toBeInTheDocument();
  expect(screen.getByText(/learn/i)).toBeInTheDocument();
  expect(screen.getByText(/request quote/i)).toBeInTheDocument();
});

test('renders the social hub when visiting /social', () => {
  window.history.pushState({}, '', '/social');

  render(<App />);

  expect(screen.getByText(/premium social workspace/i)).toBeInTheDocument();
});
