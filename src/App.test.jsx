import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import App from './App';

// The Spline scene needs a GPU canvas and a network fetch, neither of which exists in jsdom.
vi.mock('@splinetool/react-spline', () => ({
  default: () => <div data-testid="spline-scene" />,
}));

test('renders the intro and every numbered section', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Oleg Glotov' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'About me' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Work Experience' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Other projects' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /resume/i })).toHaveAttribute('href', expect.stringContaining('Oleg_Glotov_resume'));
});

test('selecting a work experience tab shows that job', async () => {
  const user = userEvent.setup();
  render(<App />);

  expect(screen.getByText('Quantitative Analyst - Cross Asset Derivatives @ BMO Capital Markets')).toBeInTheDocument();

  await user.click(screen.getByRole('tab', { name: 'TMK Group' }));

  expect(screen.getByText('Summer Intern - Software and Testing Team @ TMK Group')).toBeInTheDocument();
  expect(screen.queryByText('Quantitative Analyst - Cross Asset Derivatives @ BMO Capital Markets')).not.toBeInTheDocument();
});

test('clicking the email copies it to the clipboard and confirms', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByText('oleg@glotov.com'));

  expect(await screen.findByRole('alert')).toHaveTextContent('Email copied to clipboard!');
  expect(await navigator.clipboard.readText()).toBe('oleg@glotov.com');
});
