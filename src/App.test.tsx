import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('shows the headline, KeyShred and a way to get in touch', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/your data/i);
  expect(screen.getByRole('link', { name: /visit keyshred\.io/i })).toHaveAttribute('href', 'https://keyshred.io');
  expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
});

test('opens the Products menu by click and closes it with Escape', () => {
  render(<App />);
  const button = screen.getByRole('button', { name: /products/i });
  expect(button).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('link', { name: /^keyshred/i })).toHaveAttribute('href', '#keyshred');
  fireEvent.keyDown(button, { key: 'Escape' });
  expect(button).toHaveAttribute('aria-expanded', 'false');
});
