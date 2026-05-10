import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('<App />', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });


  it('encodes user input when Encode is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByLabelText('Input') as HTMLTextAreaElement;
    const output = screen.getByLabelText('Output') as HTMLTextAreaElement;

    await user.type(input, 'hello world & friends');
    await user.click(screen.getByRole('button', { name: 'Encode' }));

    expect(output.value).toBe('hello%20world%20%26%20friends');
  });

  it('decodes user input when Decode is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByLabelText('Input') as HTMLTextAreaElement;
    const output = screen.getByLabelText('Output') as HTMLTextAreaElement;

    await user.type(input, 'hello%20world');
    await user.click(screen.getByRole('button', { name: 'Decode' }));

    expect(output.value).toBe('hello world');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('shows an error and clears output for malformed decode input', async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByLabelText('Input') as HTMLTextAreaElement;
    const output = screen.getByLabelText('Output') as HTMLTextAreaElement;

    await user.type(input, '%E0%A4%A');
    await user.click(screen.getByRole('button', { name: 'Decode' }));

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(output.value).toBe('');
  });

  it('clears a previous error when encoding succeeds', async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByLabelText('Input') as HTMLTextAreaElement;

    await user.type(input, '%E0%A4%A');
    await user.click(screen.getByRole('button', { name: 'Decode' }));
    expect(screen.getByRole('alert')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Encode' }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('renders a footer with a link to the build commit', () => {
    render(<App />);
    const link = screen.getByRole('link', { name: /[0-9a-f]{7}/ });
    expect(link).toHaveAttribute('href', expect.stringMatching(/\/commit\/[0-9a-f]+$/));
  });

  it('starts in light mode and toggles to dark when the toggle is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    await user.click(screen.getByRole('button', { name: /switch to dark mode/i }));

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(screen.getByRole('button', { name: /switch to light mode/i })).toBeInTheDocument();
  });

  it('restores the persisted theme on mount', () => {
    localStorage.setItem('theme', 'dark');
    render(<App />);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(screen.getByRole('button', { name: /switch to light mode/i })).toBeInTheDocument();
  });
});
