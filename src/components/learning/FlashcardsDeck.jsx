import { useState } from 'react';
import { FiRotateCw, FiCheckCircle, FiChevronLeft, FiChevronRight, FiZap } from 'react-icons/fi';
import { useLearning } from '../../contexts/LearningContext';
import { renderInlineCode } from '../../utils/formatInlineCode';
import './FlashcardsDeck.css';

const FlashcardsDeck = ({ flashcards, topicId }) => {
  const { progress, toggleFlashcardMastered } = useLearning();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (!flashcards || flashcards.length === 0) return null;

  const masteredList = progress.masteredFlashcards?.[topicId] || [];
  const currentCard = flashcards[currentIndex];
  const isMastered = masteredList.includes(currentIndex);
  const masteredCount = masteredList.filter((i) => i < flashcards.length).length;

  const goTo = (nextIdx) => {
    setFlipped(false);
    setCurrentIndex(nextIdx);
  };

  return (
    <section className="flashcards-deck" aria-label="Oral Exam Active Recall Flashcards">
      <div className="flashcards-header">
        <div>
          <h2>
            <FiZap className="flashcard-title-icon" /> Oral Exam &amp; Interview Recall
          </h2>
          <p className="flashcards-subtitle">
            Answer out loud before flipping the card. Explaining concepts builds permanent recall.
          </p>
        </div>
        <div className="flashcards-mastery-badge">
          {masteredCount}/{flashcards.length} Mastered
        </div>
      </div>

      <div
        className={`flashcard-card ${flipped ? 'flipped' : ''} ${isMastered ? 'mastered' : ''}`}
        onClick={() => setFlipped((f) => !f)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setFlipped((f) => !f);
          }
        }}
      >
        <div className="flashcard-label">
          <span>{flipped ? 'ANSWER' : `QUESTION ${currentIndex + 1} OF ${flashcards.length}`}</span>
          <span className="flip-hint">
            <FiRotateCw /> Click to flip
          </span>
        </div>
        <div className="flashcard-text">
          {renderInlineCode(flipped ? currentCard.answer : currentCard.question)}
        </div>
      </div>

      <div className="flashcards-controls">
        <button
          type="button"
          className="fc-nav-btn"
          onClick={() => goTo((currentIndex - 1 + flashcards.length) % flashcards.length)}
        >
          <FiChevronLeft /> Prev
        </button>

        <button
          type="button"
          className={`fc-master-btn ${isMastered ? 'active' : ''}`}
          onClick={() => toggleFlashcardMastered(topicId, currentIndex)}
        >
          <FiCheckCircle />
          {isMastered ? 'Mastered ✓' : 'Mark as Mastered (+2 XP)'}
        </button>

        <button
          type="button"
          className="fc-nav-btn"
          onClick={() => goTo((currentIndex + 1) % flashcards.length)}
        >
          Next <FiChevronRight />
        </button>
      </div>
    </section>
  );
};

export default FlashcardsDeck;
