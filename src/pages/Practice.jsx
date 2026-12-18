import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiZap, FiRotateCw, FiCheckCircle, FiShuffle, FiAward, FiArrowRight } from 'react-icons/fi';
import curriculum from '../data/curriculum';
import { useLearning } from '../contexts/LearningContext';
import { renderInlineCode } from '../utils/formatInlineCode';
import Quiz from '../components/learning/Quiz';
import './Practice.css';

const Practice = () => {
  const { progress, toggleFlashcardMastered } = useLearning();
  const [selectedSection, setSelectedSection] = useState('career-all');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [showMockQuiz, setShowMockQuiz] = useState(false);

  const careerSections = useMemo(
    () => curriculum.sections.filter((s) => s.category === 'career-track'),
    []
  );

  const allFlashcards = useMemo(() => {
    const targetSections =
      selectedSection === 'career-all'
        ? careerSections
        : curriculum.sections.filter((s) => s.id === selectedSection);

    const cards = [];
    targetSections.forEach((section) => {
      section.topics.forEach((topic) => {
        (topic.flashcards || []).forEach((fc, idx) => {
          cards.push({
            ...fc,
            topicId: topic.id,
            topicTitle: topic.title,
            sectionId: section.id,
            sectionTitle: section.title,
            sectionIcon: section.icon,
            localIndex: idx,
          });
        });
      });
    });

    if (shuffleSeed > 0) {
      const copy = [...cards];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = (i * 37 + shuffleSeed * 13) % (i + 1);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }
    return cards;
  }, [careerSections, selectedSection, shuffleSeed]);

  const mockQuizQuestions = useMemo(() => {
    const targetSections =
      selectedSection === 'career-all'
        ? careerSections
        : curriculum.sections.filter((s) => s.id === selectedSection);

    const pool = [];
    targetSections.forEach((section) => {
      section.topics.forEach((topic) => {
        (topic.quiz || []).forEach((q) => pool.push(q));
      });
    });
    return pool.slice(0, 12);
  }, [careerSections, selectedSection]);

  const safeIndex = allFlashcards.length > 0 ? cardIndex % allFlashcards.length : 0;
  const activeCard = allFlashcards[safeIndex];
  const isMastered = activeCard
    ? (progress.masteredFlashcards?.[activeCard.topicId] || []).includes(activeCard.localIndex)
    : false;

  const totalMastered = allFlashcards.filter((c) =>
    (progress.masteredFlashcards?.[c.topicId] || []).includes(c.localIndex)
  ).length;

  return (
    <div className="practice-page">
      <div className="practice-header">
        <div>
          <span className="practice-eyebrow">ACTIVE RECALL &amp; INTERVIEW PREP</span>
          <h1>Oral Exam &amp; Job Interview Arena</h1>
          <p>
            Never blank out on constructors, Linux, pytest, CI/CD, or concurrency again.
            Drill flashcards out loud and test yourself with timed mock quizzes.
          </p>
        </div>
        {mockQuizQuestions.length > 0 && (
          <button
            type="button"
            className="btn btn-primary btn-lg mock-quiz-btn"
            onClick={() => setShowMockQuiz(true)}
          >
            <FiAward /> Start Mock Quiz ({mockQuizQuestions.length} Qs)
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="practice-filters">
        <button
          type="button"
          className={`filter-pill ${selectedSection === 'career-all' ? 'active' : ''}`}
          onClick={() => {
            setSelectedSection('career-all');
            setCardIndex(0);
            setFlipped(false);
          }}
        >
          🎯 All Job-Ready Topics
        </button>
        {careerSections.map((sec) => (
          <button
            key={sec.id}
            type="button"
            className={`filter-pill ${selectedSection === sec.id ? 'active' : ''}`}
            onClick={() => {
              setSelectedSection(sec.id);
              setCardIndex(0);
              setFlipped(false);
            }}
          >
            {sec.icon} {sec.title}
          </button>
        ))}
      </div>

      {/* Flashcard Stage */}
      {activeCard ? (
        <div className="practice-stage">
          <div className="practice-stage-meta">
            <span>
              {activeCard.sectionIcon} {activeCard.sectionTitle} →{' '}
              <Link to={`/learn/${activeCard.sectionId}/${activeCard.topicId}`}>
                {activeCard.topicTitle}
              </Link>
            </span>
            <span className="mastery-counter">
              <FiZap /> {totalMastered}/{allFlashcards.length} Mastered
            </span>
          </div>

          <div
            className={`practice-card ${flipped ? 'flipped' : ''} ${isMastered ? 'mastered' : ''}`}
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
            <div className="practice-card-top">
              <span>{flipped ? 'MODEL ANSWER' : `CARD ${safeIndex + 1} OF ${allFlashcards.length}`}</span>
              <span className="practice-flip-hint">
                <FiRotateCw /> Click or press Space to flip
              </span>
            </div>
            <div className="practice-card-body">
              {renderInlineCode(flipped ? activeCard.answer : activeCard.question)}
            </div>
          </div>

          <div className="practice-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setFlipped(false);
                setCardIndex((safeIndex - 1 + allFlashcards.length) % allFlashcards.length);
              }}
            >
              Previous
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setShuffleSeed((s) => s + 1);
                setCardIndex(0);
                setFlipped(false);
              }}
            >
              <FiShuffle /> Shuffle
            </button>

            <button
              type="button"
              className={`btn ${isMastered ? 'btn-success' : 'btn-outline-success'}`}
              onClick={() => toggleFlashcardMastered(activeCard.topicId, activeCard.localIndex)}
            >
              <FiCheckCircle /> {isMastered ? 'Mastered ✓' : 'Got It! (+2 XP)'}
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setFlipped(false);
                setCardIndex((safeIndex + 1) % allFlashcards.length);
              }}
            >
              Next Card <FiArrowRight />
            </button>
          </div>
        </div>
      ) : (
        <div className="practice-empty">
          <p>No flashcards found for this filter yet.</p>
        </div>
      )}

      {showMockQuiz && mockQuizQuestions.length > 0 && (
        <Quiz
          questions={mockQuizQuestions}
          topicId={`mock-${selectedSection}`}
          onComplete={() => setShowMockQuiz(false)}
        />
      )}
    </div>
  );
};

export default Practice;
