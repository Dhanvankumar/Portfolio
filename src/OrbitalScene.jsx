import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Code2, Database, Layers, Search, Server, X } from 'lucide-react';

const codeSample = `const idea = "your next project";

function build(idea) {
  return {
    design: "crafted",
    code: "reliable",
    status: "online",
  };
}`;
const codeTokens = /("(?:[^"]*)"?|'(?:[^']*)'?|\b(?:const|function|return|async|await)\b|\b(?:build|idea|design|code|status)\b)/g;

const nodes = [
  { title: 'Frontend', detail: 'React UI & accessible components', icon: Code2, className: 'frontend' },
  { title: 'Backend', detail: 'Java, Node.js & REST APIs', icon: Server, className: 'backend' },
  { title: 'Database', detail: 'MongoDB, MySQL & PostgreSQL', icon: Database, className: 'database' },
  { title: 'Full stack', detail: 'Bringing each layer together', icon: Layers, className: 'fullstack' },
];

function colorizeCode(code) {
  return code.split(codeTokens).map((token, index) => {
    if (/^(const|function|return|async|await)$/.test(token)) {
      return <span className="laptop-code-keyword" key={index}>{token}</span>;
    }
    if (/^["']/.test(token)) {
      return <span className="laptop-code-string" key={index}>{token}</span>;
    }
    if (/^(build|idea)$/.test(token)) {
      return <span className="laptop-code-function" key={index}>{token}</span>;
    }
    if (/^(design|code|status)$/.test(token)) {
      return <span className="laptop-code-property" key={index}>{token}</span>;
    }
    return token;
  });
}

function searchPortfolio(query) {
  const searchTerm = query.trim().toLowerCase();
  const seen = new Set();

  return Array.from(document.querySelectorAll('main section'))
    .flatMap((section) => {
      const sectionTitle = section.querySelector('h1, h2')?.textContent?.trim() || 'Portfolio';
      const sectionId = section.id || 'home';

      return Array.from(section.querySelectorAll('h1, h2, h3, p, .pills span, small'))
        .map((element) => ({
          sectionId,
          sectionTitle,
          text: element.textContent?.replace(/\s+/g, ' ').trim() || '',
        }))
        .filter(({ text }) => {
          const key = `${sectionId}:${text}`;
          if (!text || !text.toLowerCase().includes(searchTerm) || seen.has(key)) return false;
          seen.add(key);
          return true;
        });
    })
    .slice(0, 10);
}

export default function OrbitalScene() {
  const sceneRef = useRef(null);
  const laptopButtonRef = useRef(null);
  const searchInputRef = useRef(null);
  const searchDialogRef = useRef(null);
  const [activeNode, setActiveNode] = useState(0);
  const [typedCount, setTypedCount] = useState(0);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedCount(codeSample.length);
      return undefined;
    }

    let position = 0;
    let deleting = false;
    let pause = 0;
    const timer = window.setInterval(() => {
      if (deleting && pause > 0) {
        pause -= 1;
      } else if (deleting) {
        position = Math.max(0, position - 2);
        if (position === 0) deleting = false;
      } else {
        position = Math.min(codeSample.length, position + 1);
        if (position === codeSample.length) {
          deleting = true;
          pause = 18;
        }
      }
      setTypedCount(position);
    }, 45);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isSearchOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const returnFocus = laptopButtonRef.current;
    document.body.style.overflow = 'hidden';
    searchInputRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsSearchOpen(false);
        return;
      }

      if (event.key !== 'Tab' || !searchDialogRef.current) return;
      const focusable = Array.from(searchDialogRef.current.querySelectorAll('input, button'));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      returnFocus?.focus();
    };
  }, [isSearchOpen]);

  function tiltScene(event) {
    if (!sceneRef.current || event.pointerType !== 'mouse') return;
    const bounds = sceneRef.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    sceneRef.current.style.setProperty('--tilt-x', `${-y * 9}deg`);
    sceneRef.current.style.setProperty('--tilt-y', `${x * 11}deg`);
  }

  function resetTilt() {
    if (!sceneRef.current) return;
    sceneRef.current.style.setProperty('--tilt-x', '0deg');
    sceneRef.current.style.setProperty('--tilt-y', '0deg');
  }

  const active = nodes[activeNode];
  const typedCode = codeSample.slice(0, typedCount);
  const currentLine = typedCode.split('\n').length;
  const lineCount = codeSample.split('\n').length;
  const results = searchQuery.trim() ? searchPortfolio(searchQuery) : [];
  const portalTarget = isSearchOpen ? document.querySelector('.site') : null;

  return (
    <div className="orbital-scene" role="group" aria-label="Interactive 3D technology ecosystem">
      <div
        className="orbital-scene__space"
        ref={sceneRef}
        onPointerMove={tiltScene}
        onPointerLeave={resetTilt}
      >
        <div className="orbital-scene__glow" />
        <div className="orbital-scene__orbit orbital-scene__orbit--outer" />
        <div className="orbital-scene__orbit orbital-scene__orbit--middle" />
        <div className="orbital-scene__orbit orbital-scene__orbit--inner" />
        <div className="orbital-scene__orbit orbital-scene__orbit--vertical" />
        <button
          className="orbital-scene__laptop"
          ref={laptopButtonRef}
          type="button"
          aria-label="Open laptop to search the portfolio"
          onClick={() => setIsSearchOpen(true)}
        >
          <div className="orbital-scene__laptop-screen-shell">
            <div className="orbital-scene__laptop-screen">
              <div className="orbital-scene__laptop-titlebar">
                <span className="orbital-scene__window-dots"><i /><i /><i /></span>
                <span>portfolio.jsx</span>
                <span className="orbital-scene__live-dot" />
              </div>
              <div className="orbital-scene__laptop-editor">
                <div className="orbital-scene__line-numbers" aria-hidden="true">
                  {Array.from({ length: lineCount }, (_, index) => (
                    <span className={currentLine === index + 1 ? 'is-current' : ''} key={index}>{index + 1}</span>
                  ))}
                </div>
                <pre><code>{colorizeCode(typedCode)}</code><span className="orbital-scene__typing-caret" /></pre>
              </div>
              <div className="orbital-scene__laptop-status">
                <span>JavaScript</span>
                <span>Ln {currentLine} · LIVE</span>
              </div>
            </div>
          </div>
          <div className="orbital-scene__laptop-hinge" />
          <div className="orbital-scene__laptop-base">
            <div className="orbital-scene__keyboard" />
            <div className="orbital-scene__trackpad" />
          </div>
        </button>
        {nodes.map(({ title, icon: Icon, className }, index) => (
          <button
            className={`orbital-scene__node orbital-scene__node--${className}${activeNode === index ? ' is-active' : ''}`}
            key={title}
            type="button"
            aria-label={`${title}: ${nodes[index].detail}`}
            aria-pressed={activeNode === index}
            onClick={() => setActiveNode(index)}
          >
            <Icon size={19} strokeWidth={1.8} />
            <span>{title}</span>
          </button>
        ))}
        <span className="orbital-scene__signal orbital-scene__signal--one" />
        <span className="orbital-scene__signal orbital-scene__signal--two" />
        <span className="orbital-scene__signal orbital-scene__signal--three" />
      </div>
      <div className="orbital-scene__caption" aria-live="polite">
        <span className="orbital-scene__caption-icon"><active.icon size={16} /></span>
        <span><strong>{active.title}</strong><small>{active.detail}</small></span>
        <span className="orbital-scene__caption-status"><i /> ONLINE</span>
      </div>
      {portalTarget && createPortal(
        <div
          className="portfolio-search-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsSearchOpen(false);
          }}
        >
          <section
            className="portfolio-search-window"
            ref={searchDialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio search"
          >
            <div className="portfolio-search-ambient" aria-hidden="true" />
            <header className="portfolio-search-titlebar">
              <span className="orbital-scene__window-dots" aria-hidden="true"><i /><i /><i /></span>
              <span>portfolio.jsx</span>
              <span className="portfolio-search-titlebar-end">
                <span className="orbital-scene__live-dot" aria-hidden="true" />
                <button type="button" className="portfolio-search-close" aria-label="Close portfolio search" onClick={() => setIsSearchOpen(false)}>
                  <X size={16} />
                </button>
              </span>
            </header>
            <div className="portfolio-search-editor">
            <div className="portfolio-search-gutter" aria-hidden="true">
              {Array.from({ length: 60 }, (_, index) => (
                <span className={index === 0 ? 'is-current' : ''} key={index}>{index + 1}</span>
              ))}
            </div>
            <div className="portfolio-search-content">
              <p className="portfolio-search-comment">{'// Wellcome to Aditya Univers'}</p>
              <div className="portfolio-search-input-wrap">
                <Search size={21} aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search projects, skills, experience..."
                  aria-label="Search portfolio"
                />
                <kbd>ESC</kbd>
              </div>
              <p className="portfolio-search-hint">Search across projects, skills, experience and more.</p>
              {searchQuery.trim() ? (
                <div className="portfolio-search-results" aria-live="polite">
                  <p className="portfolio-search-count">
                    {results.length ? `${results.length} result${results.length === 1 ? '' : 's'} found` : 'No matches found'}
                  </p>
                  {results.length ? (
                    <ul>
                      {results.map((result, index) => (
                        <li key={`${result.sectionId}-${result.text}-${index}`}>
                          <button
                            type="button"
                            onClick={() => {
                              const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
                              document.getElementById(result.sectionId)?.scrollIntoView({ behavior });
                              setIsSearchOpen(false);
                            }}
                          >
                            <span><small>{result.sectionTitle}</small><strong>{result.text}</strong></span>
                            <ArrowUpRight size={18} aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : <p className="portfolio-search-empty">Try another word, like React, Java or Projects.</p>}
                </div>
              ) : (
                <div className="portfolio-search-suggestions">
                  <span>Try searching</span>
                  {['React', 'Java', 'Projects', 'Experience'].map((suggestion) => (
                    <button type="button" key={suggestion} onClick={() => setSearchQuery(suggestion)}>{suggestion}</button>
                  ))}
                </div>
              )}
            </div>
            </div>
            <footer className="portfolio-search-status">
              <span>JavaScript</span>
              <span>
                {searchQuery.trim()
                  ? `${results.length} match${results.length === 1 ? '' : 'es'} · LIVE`
                  : 'Ln 1 · LIVE'}
              </span>
            </footer>
          </section>
        </div>,
        portalTarget,
      )}
    </div>
  );
}
