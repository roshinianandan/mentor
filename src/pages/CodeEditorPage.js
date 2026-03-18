import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { useApp } from '../context/AppContext';
import { STARTER_CODE, analyzeCode } from '../utils/mockAnalysis';
import AnalysisPanel from '../components/AnalysisPanel';

const LANGUAGES = [
  { value: 'python', label: 'Python' },
  { value: 'java',   label: 'Java'   },
  { value: 'cpp',    label: 'C++'    },
];

export default function CodeEditorPage() {
  const { updateKnowledge, addSubmission, showToast } = useApp();
  const [lang,       setLang]       = useState('python');
  const [code,       setCode]       = useState(STARTER_CODE.python);
  const [submitting, setSubmitting] = useState(false);
  const [result,     setResult]     = useState(null);

  const handleLangChange = (l) => { setLang(l); setCode(STARTER_CODE[l]); setResult(null); };
  const handleReset = () => { setCode(STARTER_CODE[lang]); setResult(null); };

  const handleSubmit = async () => {
    if (submitting) return;
    setSubmitting(true);
    setResult(null);
    try {
      const r = await analyzeCode(code);
      setResult(r);
      updateKnowledge(r.concept, 0.03);
      addSubmission({ result: r, lang, time: new Date().toLocaleTimeString() });
      showToast('Analysis complete!', '🔍');
    } catch {
      showToast('Analysis failed. Try again.', '✕');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="d-flex flex-column" style={{ height: '100vh' }}>
      {/* Page header */}
      <div className="px-4 pt-4 pb-2">
        <h4 style={{ fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 2 }}>Code Editor</h4>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: 0 }}>Write code, submit, and get AI-powered analysis</p>
      </div>

      {/* Editor + Analysis layout */}
      <div className="flex-grow-1 px-4 pb-4" style={{ minHeight: 0 }}>
        <div className="d-flex gap-3 h-100">

          {/* Editor panel */}
          <div className="editor-panel flex-grow-1">
            {/* Toolbar */}
            <div className="editor-toolbar">
              <span className="font-mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>lang:</span>
              <div className="d-flex gap-1">
                {LANGUAGES.map(l => (
                  <button
                    key={l.value}
                    className={`lang-tab ${lang === l.value ? 'active' : ''}`}
                    onClick={() => handleLangChange(l.value)}
                  >{l.label}</button>
                ))}
              </div>
              <div className="flex-grow-1" />
              <button className="btn btn-outline-secondary btn-sm" onClick={handleReset}>
                <i className="bi bi-arrow-counterclockwise me-1"></i>Reset
              </button>
              <button className="btn btn-green btn-sm px-3" onClick={handleSubmit} disabled={submitting}>
                {submitting ? (
                  <><span className="spinner-sm animate-spin me-1"></span>Analyzing…</>
                ) : (
                  <><i className="bi bi-play-fill me-1"></i>Submit</>
                )}
              </button>
            </div>

            {/* Monaco */}
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <Editor
                height="100%"
                language={lang === 'cpp' ? 'cpp' : lang}
                value={code}
                onChange={val => setCode(val || '')}
                theme="vs-dark"
                options={{
                  fontSize: 13,
                  fontFamily: "'Fira Code', monospace",
                  fontLigatures: true,
                  lineHeight: 22,
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  padding: { top: 14, bottom: 14 },
                  renderLineHighlight: 'line',
                  cursorBlinking: 'smooth',
                  smoothScrolling: true,
                  tabSize: 2,
                  wordWrap: 'on',
                  overviewRulerLanes: 0,
                  scrollbar: { verticalScrollbarSize: 6, horizontalScrollbarSize: 6 },
                }}
              />
            </div>
          </div>

          {/* Analysis panel */}
          <div style={{ width: 370, flexShrink: 0 }}>
            <AnalysisPanel result={result} submitting={submitting} />
          </div>
        </div>
      </div>
    </div>
  );
}
