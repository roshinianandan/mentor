import React, { useState, useEffect } from 'react';
import { CONCEPTS } from '../context/AppContext';
import DifficultyBadge from './DifficultyBadge';

function ResultBadge({ variant, children }) {
  return (
    <span className={`result-badge badge-${variant}`}>{children}</span>
  );
}

export default function AnalysisPanel({ result, submitting }) {
  const [hintsRevealed, setHintsRevealed] = useState(0);
  useEffect(() => { setHintsRevealed(0); }, [result]);

  const concept = result ? CONCEPTS.find(c => c.key === result.concept) : null;

  return (
    <div className="analysis-panel">
      {/* Header */}
      <div className="analysis-header">
        <span style={{ fontSize: 16 }}>🔍</span>
        <span style={{ fontSize: 13, fontWeight: 700 }}>AI Analysis</span>
        {result && !submitting && (
          <span className="ms-auto font-mono" style={{ fontSize: 11, color: 'var(--green)' }}>● complete</span>
        )}
        {submitting && (
          <span className="ms-auto font-mono" style={{ fontSize: 11, color: 'var(--orange)' }}>◌ analyzing…</span>
        )}
      </div>

      {/* Body */}
      <div className="flex-grow-1 overflow-auto p-3">

        {/* Empty */}
        {!result && !submitting && (
          <div className="d-flex flex-column align-items-center justify-content-center h-100 text-center p-4">
            <div style={{ fontSize: 40, marginBottom: 12, opacity: 0.4 }}>💡</div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Submit your code to receive AI-powered analysis, progressive hints, and recommended problems.
            </p>
          </div>
        )}

        {/* Loading */}
        {submitting && (
          <div className="d-flex flex-column align-items-center justify-content-center h-100 gap-3">
            <div className="spinner-ring animate-spin-slow"></div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--accent)' }}>Analyzing your code…</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Detecting patterns and mistakes</div>
          </div>
        )}

        {/* Result */}
        {result && !submitting && (
          <div className="animate-fade-in">
            {/* Mistake */}
            <div className="mb-3">
              <ResultBadge variant="error">⚠ Mistake Detected</ResultBadge>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>{result.mistake}</div>
              <div style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--text-secondary)' }}>{result.explanation}</div>
            </div>

            <div className="divider" />

            {/* Concept + Confidence */}
            <div className="mb-3">
              <ResultBadge variant="info">◈ Concept</ResultBadge>
              <div className="d-flex justify-content-between align-items-center mb-1">
                <span style={{ fontSize: 13, fontWeight: 700, color: concept?.color }}>{concept?.label}</span>
                <span className="font-mono" style={{ fontSize: 12, color: 'var(--accent)' }}>
                  {Math.round(result.confidence * 100)}%
                </span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>AI confidence score</div>
              <div className="confidence-bar-bg">
                <div className="confidence-bar-fill" style={{ width: `${result.confidence * 100}%` }} />
              </div>
            </div>

            <div className="divider" />

            {/* Hints */}
            <div className="mb-3">
              <ResultBadge variant="warn">💡 Hints ({hintsRevealed}/{result.hints.length})</ResultBadge>
              <div className="d-flex flex-column gap-2">
                {result.hints.slice(0, hintsRevealed).map((h, i) => (
                  <div key={i} className="hint-item animate-fade-in d-flex gap-2">
                    <div style={{
                      background: 'var(--accent-dim)', color: 'var(--accent)',
                      width: 18, height: 18, borderRadius: 4,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 10, fontWeight: 700, flexShrink: 0, marginTop: 1,
                      fontFamily: 'Fira Code, monospace',
                    }}>{i + 1}</div>
                    <div>{h}</div>
                  </div>
                ))}
                {hintsRevealed < result.hints.length ? (
                  <button className="hint-reveal-btn" onClick={() => setHintsRevealed(n => n + 1)}>
                    {hintsRevealed === 0 ? '→ Reveal first hint' : `→ Reveal hint ${hintsRevealed + 1}`}
                  </button>
                ) : (
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center' }}>✓ All hints revealed</div>
                )}
              </div>
            </div>

            <div className="divider" />

            {/* Recommended */}
            <div>
              <ResultBadge variant="success">⚑ Next Problem</ResultBadge>
              <div className="d-flex align-items-center justify-content-between p-3 rounded"
                style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 3 }}>{result.recommendedProblem.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Recommended based on your weakness</div>
                </div>
                <DifficultyBadge difficulty={result.recommendedProblem.difficulty} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
