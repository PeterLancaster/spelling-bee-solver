import { useState } from 'react';
import './LetterInput.css';

interface LetterInputProps {
  onSubmit: (letters: string[]) => void;
}

export default function LetterInput({ onSubmit }: LetterInputProps) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value.toLowerCase().replace(/[^a-z]/g, '');
    setValue(raw.slice(0, 7));
    setError('');
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (value.length !== 7) {
      setError('Enter exactly 7 letters');
      return;
    }
    if (new Set(value).size !== 7) {
      setError('All 7 letters must be unique');
      return;
    }
    onSubmit(value.split(''));
  }

  return (
    <form className="letter-input" onSubmit={handleSubmit}>
      <label htmlFor="letters">Enter 7 letters (first = center):</label>
      <div className="input-row">
        <input
          id="letters"
          type="text"
          value={value}
          onChange={handleChange}
          placeholder="e.g. tangelo"
          maxLength={7}
          autoComplete="off"
          spellCheck={false}
        />
        <button type="submit" disabled={value.length !== 7}>
          Solve
        </button>
      </div>
      {error && <p className="error">{error}</p>}
      <p className="hint">
        Type 7 unique letters. The first letter will be the required center letter.
      </p>
    </form>
  );
}
