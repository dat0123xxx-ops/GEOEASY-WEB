import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Search, X, MapPin, Mountain, Waves, ArrowRight } from 'lucide-react';
import { PlaceIndexItem } from './g01.types';
import { searchG01Places } from './g01.searchIndex';

interface G01SearchProps {
  onSelectPlace: (place: PlaceIndexItem) => void;
  className?: string;
}

export const G01Search: React.FC<G01SearchProps> = ({
  onSelectPlace,
  className = ''
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const results = useMemo(() => searchG01Places(query, 6), [query]);
  const resultListId = useId();
  const showResults = isOpen && results.length > 0;

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleClickOutside);
    return () => document.removeEventListener('pointerdown', handleClickOutside);
  }, []);

  const changeQuery = (value: string) => {
    setQuery(value);
    setIsOpen(value.trim().length >= 2);
    setSelectedIndex(0);
  };

  const handleSelect = (place: PlaceIndexItem) => {
    onSelectPlace(place);
    setQuery(place.nameVi);
    setSelectedIndex(0);
    inputRef.current?.focus({ preventScroll: true });
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Escape' && isOpen) {
      e.preventDefault();
      setIsOpen(false);
      return;
    }
    if (!isOpen || results.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[selectedIndex]) {
        handleSelect(results[selectedIndex]);
      }
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'mountain_range':
      case 'peak':
        return <Mountain size={13} className="text-amber-600 dark:text-amber-400" />;
      case 'river':
      case 'lake':
      case 'sea_ocean':
        return <Waves size={13} className="text-sky-600 dark:text-sky-400" />;
      default:
        return <MapPin size={13} className="text-[#367EC7] dark:text-[#79B9F2]" />;
    }
  };

  return (
    <div ref={containerRef} className={`relative select-none ${className}`} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
    }}>
      {/* Search Input Box */}
      <div className="relative flex items-center">
        <div className="absolute left-3.5 text-[#607284] dark:text-[#B1C6D6] pointer-events-none">
          <Search size={16} />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => changeQuery(e.target.value)}
          onFocus={() => {
            if (query.trim().length >= 2) setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Tìm địa danh: Everest, An-pơ, Sông Nin, Trường Giang,..."
          aria-label="Tìm kiếm địa danh trên bản đồ"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={showResults}
          aria-controls={showResults ? resultListId : undefined}
          aria-activedescendant={showResults ? `${resultListId}-${selectedIndex}` : undefined}
          className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-white/95 dark:bg-[#152E45]/95 backdrop-blur-md border border-[#DDE6EA] dark:border-[#315066] shadow-md text-xs sm:text-sm text-[#3B5374] dark:text-[#E9F4FC] placeholder-[#8C9AA8] focus:outline-hidden focus:ring-2 focus:ring-[#367EC7]/40 focus:border-[#367EC7] transition-all"
        />

        {query && (
          <button
            type="button"
            onClick={() => {
              changeQuery('');
              inputRef.current?.focus();
            }}
            aria-label="Xóa từ khóa tìm kiếm"
            className="absolute right-2.5 w-6 h-6 rounded-full flex items-center justify-center text-[#607284] hover:bg-slate-100 dark:hover:bg-[#1c3d5a]"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Autocomplete Dropdown */}
      {showResults && (
        <div className="absolute top-full left-0 right-0 mt-2 z-50 rounded-2xl bg-white/98 dark:bg-[#152E45]/98 backdrop-blur-md border border-[#DDE6EA] dark:border-[#315066] shadow-2xl overflow-hidden divide-y divide-[#DDE6EA]/70 dark:divide-[#315066]/70 animate-in fade-in slide-in-from-top-1 duration-150">
          <div className="p-2 text-[10px] font-bold text-[#607284] dark:text-[#B1C6D6] uppercase tracking-wider bg-[#F9FBFA] dark:bg-[#0C1F31]">
            Địa danh trong Atlat ({results.length} kết quả)
          </div>

          <div id={resultListId} role="listbox" aria-label="Địa danh trong Atlat" className="max-h-64 overflow-y-auto">
            {results.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  id={`${resultListId}-${idx}`}
                  type="button"
                  role="option"
                  tabIndex={-1}
                  aria-selected={isSelected}
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full p-3 text-left flex items-start justify-between gap-3 transition-colors ${
                    isSelected
                      ? 'bg-[#E0F0F6]/80 dark:bg-[#1c3d5a]/80 text-[#17202B] dark:text-white'
                      : 'hover:bg-slate-50 dark:hover:bg-[#1c3d5a]/40 text-[#3B5374] dark:text-[#E9F4FC]'
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="p-1 rounded-md bg-white/80 dark:bg-[#0C1F31]/80 shadow-2xs">
                        {getCategoryIcon(item.category)}
                      </span>
                      <span className="font-bold text-xs sm:text-sm truncate">
                        {item.nameVi}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-sm font-medium bg-[#367EC7]/10 text-[#367EC7] dark:text-[#79B9F2]">
                        {item.categoryLabelVi}
                      </span>
                    </div>

                    <div className="text-[11px] text-[#607284] dark:text-[#B1C6D6] line-clamp-1">
                      {item.nameEn} · {item.continent} {item.elevationOrLength ? `· ${item.elevationOrLength}` : ''}
                    </div>
                  </div>

                  <ArrowRight size={14} className="text-[#367EC7] dark:text-[#79B9F2] shrink-0 mt-2" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* No results notice */}
      {isOpen && query.trim().length >= 2 && results.length === 0 && (
        <div role="status" className="absolute top-full left-0 right-0 mt-2 z-50 p-4 rounded-2xl bg-white dark:bg-[#152E45] border border-[#DDE6EA] dark:border-[#315066] shadow-xl text-center text-xs text-[#607284] dark:text-[#B1C6D6]">
          Chưa có kết quả cho &quot;{query}&quot;. Em có thể thử <em>Hi-ma-lay-a, An-pơ, Sông Nin, Everest, Trường Giang</em>.
        </div>
      )}
    </div>
  );
};
