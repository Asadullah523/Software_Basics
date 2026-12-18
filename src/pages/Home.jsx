import { Link } from 'react-router-dom';
import { FiArrowRight, FiCode, FiBook, FiTrendingUp, FiAward, FiUsers, FiZap } from 'react-icons/fi';
import curriculum from '../data/curriculum';
import './Home.css';

const Home = () => {
  const totalSections = curriculum.sections.length;
  const totalLessons = curriculum.sections.reduce((sum, s) => sum + s.topics.length, 0);
  const totalQuizzes = curriculum.sections.reduce(
    (sum, s) => sum + s.topics.filter(t => t.quiz && t.quiz.length > 0).length,
    0
  );
  const totalFlashcards = curriculum.sections.reduce(
    (sum, s) => sum + s.topics.reduce((acc, t) => acc + (t.flashcards?.length || 0), 0),
    0
  );

  const features = [
    {
      icon: <FiCode />,
      title: 'Job-Ready Curriculum',
      description: `${totalSections} modules covering Linux, Bash, Python OOP, pytest, GitLab CI, Docker, C++, Concurrency & Android ADB`
    },
    {
      icon: <FiBook />,
      title: 'Active Recall Flashcards',
      description: `${totalFlashcards}+ oral-exam and interview flashcards so you never blank out under pressure`
    },
    {
      icon: <FiTrendingUp />,
      title: 'Progress & Notes',
      description: 'Track streaks, XP, section mastery, and save personal Feynman notes per lesson'
    },
    {
      icon: <FiAward />,
      title: 'Interactive Quizzes',
      description: 'Test your understanding with instant explanations and mock interview drills'
    },
    {
      icon: <FiUsers />,
      title: 'Production Examples',
      description: 'Copy-ready Python, Bash, Dockerfile, CMake, and .gitlab-ci.yml snippets from real engineering teams'
    },
    {
      icon: <FiZap />,
      title: 'AI-Era Discipline',
      description: 'Learn how to pair with AI coding assistants while building rock-solid fundamentals'
    }
  ];

  const stats = [
    { number: `${totalLessons}+`, label: 'Deep Lessons' },
    { number: `${totalSections}`, label: 'Skill Modules' },
    { number: `${totalQuizzes}+`, label: 'Topic Quizzes' },
    { number: `${totalFlashcards}+`, label: 'Recall Cards' }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background hero-gradient-bg"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">🚀</span>
            <span>Your Journey Starts Here</span>
          </div>
          
          <h1 className="hero-title">
            Become a <span className="text-gradient">Software Engineer</span>
            <br />from Scratch
          </h1>
          
          <p className="hero-subtitle">
            Master software engineering fundamentals with our comprehensive,
            beginner-friendly curriculum. Build a strong foundation that will
            last throughout your career.
          </p>
          
          <div className="hero-buttons">
            <Link to="/dashboard" className="btn btn-primary btn-lg">
              Start Learning <FiArrowRight />
            </Link>
            <Link to="/practice" className="btn btn-secondary btn-lg">
              Interview Drill Arena
            </Link>
          </div>

          {/* Stats */}
          <div className="hero-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose CodeFoundations?</h2>
            <p>Everything you need to master software engineering fundamentals</p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card card-premium">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Path Preview */}
      <section className="learning-path-section">
        <div className="container">
          <div className="section-header">
            <h2>Your Learning Journey</h2>
            <p>From absolute beginner to confident software engineer</p>
          </div>
          
          <div className="learning-path">
            <div className="path-item">
              <div className="path-number">1</div>
              <div className="path-content">
                <h3>Linux &amp; Bash</h3>
                <p>Command line, permissions, processes, and automation scripts</p>
              </div>
            </div>
            
            <div className="path-arrow">→</div>
            
            <div className="path-item">
              <div className="path-number">2</div>
              <div className="path-content">
                <h3>Python &amp; OOP</h3>
                <p>Constructors, clean classes, REST APIs, and smart AI workflows</p>
              </div>
            </div>
            
            <div className="path-arrow">→</div>
            
            <div className="path-item">
              <div className="path-number">3</div>
              <div className="path-content">
                <h3>Testing, CI/CD &amp; Docker</h3>
                <p>pytest, Git merge requests, GitLab CI pipelines, and containers</p>
              </div>
            </div>
            
            <div className="path-arrow">→</div>
            
            <div className="path-item">
              <div className="path-number">4</div>
              <div className="path-content">
                <h3>Systems &amp; Android</h3>
                <p>C++ RAII, concurrency, RTOS/IPC, design patterns, and ADB</p>
              </div>
            </div>
          </div>
          
          <div className="cta-center">
            <Link to="/roadmap" className="btn btn-primary">
              Explore Full Roadmap <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Start Your Journey?</h2>
            <p>
              Join thousands of learners mastering software engineering fundamentals.
              Start learning today, completely free!
            </p>
            <Link to="/dashboard" className="btn btn-primary btn-lg">
              Get Started Now <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
