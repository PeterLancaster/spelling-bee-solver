import { useState, useEffect } from 'react';
import LetterInput from './components/LetterInput';
import Honeycomb from './components/Honeycomb';
import WordList from './components/WordList';
import { solve } from './utils/solver';
import type { SolvedWord } from './utils/solver';
import './App.css';

function App() {
  const [letters, setLetters] = useState<string[]>([]);
  const [results, setResults] = useState<SolvedWord[]>([]);

  useEffect(() => {
    if (letters.length !== 7) {
      setResults([]);
      return;
    }
    setResults(solve(letters, letters[0]));
  }, [letters]);

  function handleSwap(index: number) {
    setLetters(prev => {
      const next = [...prev];
      [next[0], next[index]] = [next[index], next[0]];
      return next;
    });
  }

  return (
    <div className="app">
      <h1>Spelling Bee Solver</h1>
      <LetterInput onSubmit={setLetters} />
      {letters.length === 7 && (
        <>
          <Honeycomb letters={letters} onSwap={handleSwap} />
          <WordList results={results} />
        </>
      )}
    </div>
  );
}

export default App;
