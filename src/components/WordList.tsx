import type { SolvedWord } from '../utils/solver';
import './WordList.css';

interface WordListProps {
  results: SolvedWord[];
}

export default function WordList({ results }: WordListProps) {
  if (results.length === 0) {
    return <p className="no-results">No words found. Try different letters!</p>;
  }

  const pangramCount = results.filter(r => r.isPangram).length;
  const unlikelyCount = results.filter(r => r.unlikely).length;
  const likelyWords = results.filter(r => !r.unlikely);
  const unlikelyWords = results.filter(r => r.unlikely);

  return (
    <div className="word-list">
      <div className="summary">
        <strong>{results.length}</strong> words found
        {pangramCount > 0 && (
          <>
            {' '}&middot; <strong>{pangramCount}</strong> pangram{pangramCount > 1 ? 's' : ''}
          </>
        )}
        {unlikelyCount > 0 && (
          <>
            {' '}&middot; <strong>{unlikelyCount}</strong> unlikely
          </>
        )}
      </div>

      <div className="words">
        {likelyWords.map(({ word, isPangram }) => (
          <span
            key={word}
            className={`word ${isPangram ? 'pangram' : ''}`}
          >
            {word}
          </span>
        ))}
      </div>

      {unlikelyWords.length > 0 && (
        <details className="unlikely-section">
          <summary>
            {unlikelyWords.length} unlikely word{unlikelyWords.length > 1 ? 's' : ''}
          </summary>
          <div className="words">
            {unlikelyWords.map(({ word, isPangram }) => (
              <span
                key={word}
                className={`word unlikely ${isPangram ? 'pangram' : ''}`}
              >
                {word}
              </span>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
