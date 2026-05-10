import { useEffect, useState } from 'react';
import { decode, encode } from './encoders/percent';

const REPO_URL = 'https://github.com/ivanfranco502/trust-encoder';
const COMMIT_SHA = __COMMIT_SHA__;
const SHORT_SHA = COMMIT_SHA.slice(0, 7);
const COMMIT_URL = `${REPO_URL}/commit/${COMMIT_SHA}`;

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  try {
    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') return stored;
    const mql = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (mql?.matches) return 'dark';
  } catch {
    // localStorage / matchMedia unavailable — fall through
  }
  return 'light';
}

export default function App() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const handleEncode = () => {
    setError(null);
    setOutput(encode(input));
  };

  const handleDecode = () => {
    const result = decode(input);
    if (result.ok) {
      setError(null);
      setOutput(result.value);
    } else {
      setError(result.error);
      setOutput('');
    }
  };

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  return (
    <main className="app">
      <header className="header">
        <div>
          <h1>Trust Encoder</h1>
          <p className="subtitle">Percentage encoding (URL encoding)</p>
        </div>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        >
          {theme === 'light' ? 'Dark' : 'Light'}
        </button>
      </header>

      <label htmlFor="input">Input</label>
      <textarea
        id="input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={5}
        placeholder="Enter text to encode or a percent-encoded string to decode"
      />

      <div className="actions">
        <button type="button" onClick={handleEncode}>
          Encode
        </button>
        <button type="button" onClick={handleDecode}>
          Decode
        </button>
      </div>

      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}

      <label htmlFor="output">Output</label>
      <textarea id="output" value={output} readOnly rows={5} />

      <footer className="footer">
        Built from commit{' '}
        <a href={COMMIT_URL} target="_blank" rel="noreferrer noopener">
          {SHORT_SHA}
        </a>
      </footer>
    </main>
  );
}
