import React, { useEffect, useRef, useState } from 'react';
import { LANGUAGES } from '../data/waygroundData';
import './LanguagePicker.css';

export const LanguagePicker: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('English');
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClickOut = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOut);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOut);
    };
  }, []);

  return (
    <div className="wg-lang-picker" ref={wrapRef}>
      {open && (
        <ul className="wg-lang-menu" role="listbox" aria-label="Select site language">
          {LANGUAGES.map((lang) => (
            <li key={lang.code}>
              <button
                type="button"
                role="option"
                aria-selected={selected === lang.label}
                className={`wg-lang-opt ${selected === lang.label ? 'is-selected' : ''}`}
                onClick={() => {
                  setSelected(lang.label);
                  setOpen(false);
                }}
              >
                {lang.label}
              </button>
            </li>
          ))}
        </ul>
      )}

      <button
        type="button"
        className="wg-lang-trigger"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{selected}</span>
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="currentColor"
          aria-hidden="true"
          style={{
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.16s ease',
          }}
        >
          <path d="M5 2.5L9 7.5H1L5 2.5Z" />
        </svg>
      </button>
    </div>
  );
};
