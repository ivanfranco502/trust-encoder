import { useState } from 'react';
import { decode, encode } from './encoders/percent';

export default function App() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);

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

  return (
    <main className="app">
      <h1>Trust Encoder</h1>
      <p className="subtitle">Percentage encoding (URL encoding)</p>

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
    </main>
  );
}
