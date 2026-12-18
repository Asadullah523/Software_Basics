import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight, FiCheckCircle, FiBook, FiRefreshCw, FiCopy, FiCheck, FiEdit3, FiClock } from 'react-icons/fi';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { motion as Motion } from 'framer-motion';
import { useLearning } from '../contexts/LearningContext';
import curriculum from '../data/curriculum';
import Quiz from '../components/learning/Quiz';
import FlashcardsDeck from '../components/learning/FlashcardsDeck';
import BookmarkButton from '../components/common/BookmarkButton';
import './LessonView.css';

const CodeBlockWithCopy = ({ language, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="code-block-wrapper">
      <div className="code-block-toolbar">
        <span className="code-lang-tag">{language || 'text'}</span>
        <button type="button" className="copy-code-btn" onClick={handleCopy}>
          {copied ? <><FiCheck /> Copied</> : <><FiCopy /> Copy</>}
        </button>
      </div>
      <SyntaxHighlighter
        style={vscDarkPlus}
        language={language || 'text'}
        PreTag="div"
        customStyle={{ margin: 0, borderTopLeftRadius: 0, borderTopRightRadius: 0 }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
};

const LessonNotes = ({ topicId, initialNote, saveLessonNote }) => {
  const [noteText, setNoteText] = useState(initialNote);
  const [noteSaved, setNoteSaved] = useState(false);

  const handleNoteChange = (e) => {
    const next = e.target.value;
    setNoteText(next);
    saveLessonNote(topicId, next);
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 1200);
  };

  return (
    <section className="lesson-notes-box">
      <div className="lesson-notes-header">
        <h3><FiEdit3 /> My Notes (Explain It in Your Own Words)</h3>
        {noteSaved && <span className="note-saved-badge">Saved locally</span>}
      </div>
      <textarea
        className="lesson-notes-textarea"
        rows={4}
        placeholder="Write a 2-sentence summary, tricky gotchas, or commands you want to remember for interviews..."
        value={noteText}
        onChange={handleNoteChange}
      />
    </section>
  );
};

const LessonView = () => {
  const { sectionId, topicId } = useParams();
  const navigate = useNavigate();
  const { completeLesson, isLessonCompleted, progress, saveLessonNote } = useLearning();
  const [quizTopicId, setQuizTopicId] = useState(null);
  const showQuiz = quizTopicId === topicId;

  // Find current section and topic
  const section = curriculum.sections.find(s => s.id === sectionId);
  const topic = section?.topics.find(t => t.id === topicId);

  // Find adjacent topics for navigation
  const topicIndex = section?.topics.findIndex(t => t.id === topicId) ?? -1;
  const prevTopic = topicIndex > 0 ? section.topics[topicIndex - 1] : null;
  const nextTopic = topicIndex < (section?.topics.length ?? 0) - 1 ? section.topics[topicIndex + 1] : null;

  const isCompleted = isLessonCompleted(topicId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [topicId]);

  // Lock scroll when quiz is open
  useEffect(() => {
    if (showQuiz) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showQuiz]);

  if (!section || !topic) {
    return (
      <div className="lesson-view">
        <div className="lesson-error">
          <h1>Topic Not Found</h1>
          <Link to="/dashboard" className="btn btn-primary">Back to Dashboard</Link>
        </div>
      </div>
    );
  }

  const handleComplete = () => {
    if (!isCompleted) {
      completeLesson(topicId, 10);
    }
    if (topic.quiz && topic.quiz.length > 0) {
      setQuizTopicId(topicId);
    } else if (nextTopic) {
      navigate(`/learn/${sectionId}/${nextTopic.id}`);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="lesson-view">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to="/dashboard">Dashboard</Link>
        <span>/</span>
        <Link to="/roadmap">{section.title}</Link>
        <span>/</span>
        <span>{topic.title}</span>
      </div>

      <div className="lesson-container">
        {/* Lesson Content */}
        <Motion.article
          className="lesson-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          key={topicId}
        >
          <header className="lesson-header">
            <div className="lesson-meta">
              <span className="section-badge">
                {section.icon} {section.title}
              </span>
              {topic.level && (
                <span className="level-badge">{topic.level}</span>
              )}
              {topic.readTime && (
                <span className="readtime-badge">
                  <FiClock size={12} /> {topic.readTime}
                </span>
              )}
              {isCompleted && (
                <span className="completed-badge">
                  <FiCheckCircle /> Completed
                </span>
              )}
            </div>
            <div className="lesson-title-row">
              <h1 className="lesson-title">{topic.title}</h1>
              <BookmarkButton lessonId={topicId} />
            </div>
          </header>

          {/* Main Content */}
          <div className="lesson-body">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code({ className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '');
                  const codeStr = String(children).replace(/\n$/, '');
                  const isBlock = Boolean(match || codeStr.includes('\n'));
                  return isBlock ? (
                    <CodeBlockWithCopy
                      language={match ? match[1] : 'text'}
                      code={codeStr}
                    />
                  ) : (
                    <code className={`inline-code ${className || ''}`} {...props}>
                      {children}
                    </code>
                  );
                }
              }}
            >
              {topic.content}
            </ReactMarkdown>
          </div>

          {/* Code Examples */}
          {topic.examples && topic.examples.length > 0 && (
            <div className="examples-section">
              <h2>Production Examples</h2>
              {topic.examples.map((example, index) => (
                <div key={index} className="code-example">
                  {example.title && <h3>{example.title}</h3>}
                  <CodeBlockWithCopy
                    language={example.language || 'python'}
                    code={example.code}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Active Recall Flashcards */}
          {topic.flashcards && topic.flashcards.length > 0 && (
            <FlashcardsDeck key={topicId} flashcards={topic.flashcards} topicId={topicId} />
          )}

          {/* Personal Engineering Notes (Feynman Technique) */}
          <LessonNotes
            key={`notes-${topicId}`}
            topicId={topicId}
            initialNote={progress.lessonNotes?.[topicId] || ''}
            saveLessonNote={saveLessonNote}
          />

          {/* Quiz Trigger Section */}
          <div className="lesson-actions">
            {isCompleted ? (
              <button
                className="btn btn-lg btn-outline-success"
                onClick={() => setQuizTopicId(topicId)}
              >
                {topic.quiz && topic.quiz.length > 0 ? 'Retake Quiz' : 'Review Lesson'}
                <FiRefreshCw style={{ marginLeft: '10px' }} />
              </button>
            ) : (
              <button
                className="btn btn-lg btn-success"
                onClick={handleComplete}
              >
                {topic.quiz && topic.quiz.length > 0 ? 'Complete & Take Quiz' : 'Mark as Complete'}
                <FiCheckCircle style={{ marginLeft: '10px' }} />
              </button>
            )}
          </div>

          {/* Navigation */}
          <div className="lesson-navigation">
            {prevTopic ? (
              <Link
                to={`/learn/${sectionId}/${prevTopic.id}`}
                className="nav-btn prev"
              >
                <FiChevronLeft />
                <div>
                  <span className="nav-label">Previous</span>
                  <span className="nav-title">{prevTopic.title}</span>
                </div>
              </Link>
            ) : <div />}

            {nextTopic && (
              <Link
                to={`/learn/${sectionId}/${nextTopic.id}`}
                className="nav-btn next"
              >
                <div>
                  <span className="nav-label">Next</span>
                  <span className="nav-title">{nextTopic.title}</span>
                </div>
                <FiChevronRight />
              </Link>
            )}
          </div>
        </Motion.article>

        {/* Sidebar - Topic List */}
        <aside className="lesson-sidebar">
          <h3><FiBook /> {section.title}</h3>
          <ul className="topic-list">
            {section.topics.map((t, index) => (
              <li key={t.id}>
                <Link
                  to={`/learn/${sectionId}/${t.id}`}
                  className={`topic-link ${t.id === topicId ? 'active' : ''} ${isLessonCompleted(t.id) ? 'completed' : ''}`}
                >
                  <span className="topic-number">{index + 1}</span>
                  <span className="topic-name">{t.title}</span>
                  {isLessonCompleted(t.id) && <FiCheckCircle className="check-icon" />}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {/* Quiz Modal */}
      {showQuiz && topic.quiz && topic.quiz.length > 0 && (
        <Quiz
          questions={topic.quiz}
          topicId={topicId}
          onQuizPass={() => completeLesson(topicId, 10)}
          onComplete={() => {
            setQuizTopicId(null);
          }}
        />
      )}
    </div>
  );
};

export default LessonView;
