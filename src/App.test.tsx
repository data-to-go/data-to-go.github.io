import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('shows the headline, KeyShred and a way to get in touch', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/your data/i);
  expect(screen.getByRole('link', { name: /visit keyshred\.io/i })).toHaveAttribute('href', 'https://keyshred.io');
  expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
});
