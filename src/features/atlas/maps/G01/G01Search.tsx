import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Search, X, MapPin, Mountain, Waves, ArrowRight } from 'lucide-react';
import type { PlaceIndexItem } from './g01.types';
import { searchG01Places } from './g01.searchIndex';
import { getG01SearchKeyAction } from './g01.searchNavigation';

interface G01SearchProps {
  onSelectPlace: (place: PlaceIndexItem) => void;
  inputElementRef?: React.RefObject<HTMLInputElement | null>;
}

interface G01SearchResultsProps {
  results: PlaceIndexItem[];
  selectedIndex: number;
  listId: string;
  onSelectPlace: (place: PlaceIndexItem) => void;
  onHighlight: (index: number) => void;
}

export function G01SearchResults({ results, selectedIndex, listId, onSelectPlace, onHighlight }: G01SearchResultsProps) {
  return (
    <div className="g01-search-results">
      <p role="status" className="g01-results-count">{results.length} kết quả trong Atlat · ↑/↓ chọn, Enter mở, Esc đóng</p>
      <div id={listId} role="listbox" aria-label="Địa danh trong Atlat" className="g01-result-list">
        {results.map((item, index) => {
          const Icon = ['mountain_range', 'peak'].includes(item.category) ? Mountain : ['river', 'lake', 'sea_ocean'].includes(item.category) ? Waves : MapPin;
          return (
            <button type="button" key={item.id} id={listId + '-' + index} role="option" tabIndex={-1} aria-selected={index === selectedIndex} className="g01-result" onClick={() => onSelectPlace(item)} onMouseEnter={() => onHighlight(index)}>
              <Icon size={19} aria-hidden="true" />
              <span className="g01-result-copy"><strong>{item.nameVi}</strong><span>{item.categoryLabelVi} · {item.continent}</span><span>{item.nameEn}{item.elevationOrLength ? ' · ' + item.elevationOrLength : ''}</span></span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function G01Search({ onSelectPlace, inputElementRef }: G01SearchProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const results = useMemo(() => searchG01Places(query, 6), [query]);
  const id = useId();
  const listId = id + '-results';
  const hintId = id + '-hint';
  const showResults = isOpen && results.length > 0;
  const activeIndex = Math.max(0, Math.min(selectedIndex, results.length - 1));
  const containerRef = useRef<HTMLDivElement>(null);
  const ownInputRef = useRef<HTMLInputElement>(null);
  const inputRef = inputElementRef ?? ownInputRef;

  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, []);

  useEffect(() => {
    if (showResults) document.getElementById(listId + '-' + activeIndex)?.scrollIntoView({ block: 'nearest' });
  }, [showResults, activeIndex, listId]);

  const changeQuery = (value: string) => {
    setQuery(value);
    setIsOpen(value.trim().length >= 2);
    setSelectedIndex(0);
  };
  const select = (place: PlaceIndexItem) => {
    onSelectPlace(place);
    // Returning from a pointer-selected option fires onFocus; close after it.
    inputRef.current?.focus({ preventScroll: true });
    setQuery(place.nameVi);
    setSelectedIndex(0);
    setIsOpen(false);
  };
  const keyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;
    const action = getG01SearchKeyAction(event.key, results.length, activeIndex, isOpen);
    if (!action) return;
    event.preventDefault();
    event.stopPropagation();
    if (action.type === 'close') setIsOpen(false);
    else if (action.type === 'select') select(results[action.index]);
    else {
      setSelectedIndex(action.index);
      setIsOpen(true);
    }
  };

  return (
    <div ref={containerRef} className="g01-search" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
    }}>
      <label htmlFor={id + '-input'} className="g01-field-label">Tìm địa danh</label>
      <div className="g01-search-field">
        <Search size={19} aria-hidden="true" />
        <input ref={inputRef} id={id + '-input'} type="text" autoComplete="off" spellCheck={false} value={query} onChange={event => changeQuery(event.target.value)} onFocus={() => { if (query.trim().length >= 2) setIsOpen(true); }} onKeyDown={keyDown} placeholder="Sông Nin, Everest, An-pơ…" role="combobox" aria-autocomplete="list" aria-expanded={showResults} aria-controls={showResults ? listId : undefined} aria-activedescendant={showResults ? listId + '-' + activeIndex : undefined} aria-describedby={hintId} />
        {query && <button type="button" className="g01-control g01-icon-control" aria-label="Xóa từ khóa tìm kiếm" onClick={() => { changeQuery(''); inputRef.current?.focus({ preventScroll: true }); }}><X size={18} aria-hidden="true" /></button>}
      </div>
      <p id={hintId} className="g01-field-hint">Gõ từ 2 kí tự · có dấu, không dấu hoặc tên tiếng Anh.</p>
      {showResults && <G01SearchResults results={results} selectedIndex={activeIndex} listId={listId} onSelectPlace={select} onHighlight={setSelectedIndex} />}
      {isOpen && query.trim().length >= 2 && results.length === 0 && <div role="status" className="g01-search-results g01-no-results">Chưa có kết quả cho “{query}”. Thử Sông Nin, An-pơ, Everest hoặc Trường Giang.</div>}
    </div>
  );
}
