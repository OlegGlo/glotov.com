import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import App from './App';

// jsdom reports a 1024px wide screen, so the landing page loads the 3D gearbox,
// but jsdom has no GPU canvas to draw it on. A stand-in keeps the tests about the page itself.
vi.mock('./gearbox/GearboxScene', () => ({
  default: () => <div data-testid="gearbox-scene" />,
}));

// The About section's pricer draws on a 2D canvas, which jsdom does not implement either.
vi.mock('./pricer/MonteCarloPricer', () => ({
  MonteCarloPricer: () => <div data-testid="monte-carlo-pricer" />,
}));

test('renders the intro, the numbered sections and the footer', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Oleg Glotov' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'About me' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Work Experience' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /resume/i })).toHaveAttribute('href', expect.stringContaining('Oleg_Glotov_resume'));
  expect(screen.getByText(`© ${new Date().getFullYear()} All rights reserved.`)).toBeInTheDocument();
});

test('the landing page loads the 3D gearbox on a wide screen', async () => {
  render(<App />);

  expect(await screen.findByTestId('gearbox-scene')).toBeInTheDocument();
});

test('the rails link to every social profile', () => {
  render(<App />);

  expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/olegglotov/');
  expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/OlegGlo');
  expect(screen.getByRole('link', { name: 'Telegram' })).toHaveAttribute('href', 'https://t.me/oleg_glo');
});

test('selecting a work experience tab shows that job', async () => {
  const user = userEvent.setup();
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Quantitative Analyst - Cross Asset Derivatives' })).toBeInTheDocument();

  await user.click(screen.getByRole('tab', { name: 'TMK Group' }));

  expect(screen.getByRole('heading', { name: 'Summer Intern - Software and Testing Team' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Quantitative Analyst - Cross Asset Derivatives' })).not.toBeInTheDocument();
  expect(screen.getByRole('tabpanel')).toHaveAccessibleName('TMK Group');
});

test('clicking the email copies it to the clipboard and confirms', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByText('oleg@glotov.com'));

  expect(await screen.findByRole('alert')).toHaveTextContent('Email copied to clipboard!');
  expect(await navigator.clipboard.readText()).toBe('oleg@glotov.com');
});
