import type {NarrationSegment} from './lessonNarration';

export type SpeechPhase = 'idle' | 'loading' | 'playing' | 'paused' | 'finished' | 'error';
export interface LessonSpeechState {
  phase: SpeechPhase;
  index: number;
  error: string;
}
export const INITIAL_SPEECH_STATE: LessonSpeechState = {phase: 'idle', index: 0, error: ''};
export const LESSON_SPEECH_RATES = [0.8, 1, 1.2] as const;

export function chooseVietnameseVoice(voices: readonly SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  const vietnamese = voices.filter(voice => /^vi(?:[-_]|$)/iu.test(voice.lang));
  return vietnamese.find(voice => voice.localService) ?? vietnamese.find(voice => voice.default) ?? vietnamese[0];
}

function speechError(error: string): string {
  if (error === 'language-unavailable' || error === 'voice-unavailable') return 'Chưa mở được bộ giọng tiếng Việt. Em kiểm tra kết nối rồi bấm Nghe bài để thử lại.';
  if (error === 'not-allowed') return 'Trình duyệt chưa cho phép phát giọng đọc. Em hãy bấm Nghe bài để thử lại.';
  if (error === 'network') return 'Giọng đọc đang cần kết nối mạng. Em kiểm tra kết nối rồi thử lại nhé.';
  return 'Giọng đọc bị gián đoạn. Em có thể bấm Nghe bài để thử lại.';
}

type SpeechPort = Pick<SpeechSynthesis, 'speak' | 'cancel' | 'getVoices'> & {prefetch?: (text: string, rate: number) => void};

/** One bounded utterance at a time; stale native callbacks cannot restart audio. */
export function createLessonSpeechPlayer(
  synthesis: SpeechPort,
  makeUtterance: (text: string) => SpeechSynthesisUtterance,
  onChange: (state: LessonSpeechState) => void,
  startTimeoutMs = 10_000,
) {
  let segments: readonly NarrationSegment[] = [];
  let state = {...INITIAL_SPEECH_STATE};
  let rate = 1;
  let generation = 0;
  let disposed = false;
  let active: SpeechSynthesisUtterance | undefined;
  let startTimer: ReturnType<typeof setTimeout> | undefined;

  const emit = (patch: Partial<LessonSpeechState>) => {
    state = {...state, ...patch};
    if (!disposed) onChange({...state});
  };
  const clearTimer = () => {
    if (startTimer !== undefined) clearTimeout(startTimer);
    startTimer = undefined;
  };
  const cancel = () => {
    generation++;
    clearTimer();
    const owned = active !== undefined;
    if (active) active.onstart = active.onend = active.onerror = null;
    active = undefined;
    if (owned) try { synthesis.cancel(); } catch { /* Leave controls usable. */ }
  };
  const fail = (message: string) => {
    cancel();
    emit({phase: 'error', error: message});
  };
  const speakCurrent = () => {
    if (disposed || !['playing', 'loading'].includes(state.phase)) return;
    if (state.index >= segments.length) {
      clearTimer();
      active = undefined;
      try { synthesis.cancel(); } catch { /* Audio has already finished. */ }
      emit({phase: 'finished'});
      return;
    }
    const session = generation;
    try {
      const voice = chooseVietnameseVoice(synthesis.getVoices());
      if (!voice) {
        fail(speechError('language-unavailable'));
        return;
      }
      emit({phase: 'loading'});
      const utterance = makeUtterance(segments[state.index].text);
      active = utterance; // Keep a strong reference for engines that collect queued speech.
      utterance.lang = 'vi-VN';
      utterance.rate = rate;
      utterance.pitch = 1;
      utterance.volume = 1;
      utterance.voice = voice;
      const current = () => !disposed && generation === session && active === utterance;
      utterance.onstart = () => {
        if (!current()) return;
        clearTimer(); emit({phase: 'playing'});
        const next = segments[state.index + 1];
        if (next) try { synthesis.prefetch?.(next.text, rate); } catch { /* Prepare on demand if warming fails. */ }
      };
      utterance.onend = () => {
        if (!current()) return;
        clearTimer();
        active = undefined;
        emit({index: state.index + 1});
        speakCurrent();
      };
      utterance.onerror = event => {
        if (current()) fail(speechError(event.error));
      };
      startTimer = setTimeout(() => {
        if (current()) fail('Chưa tải xong bộ giọng tiếng Việt. Em hãy kiểm tra kết nối rồi thử lại.');
      }, startTimeoutMs);
      synthesis.speak(utterance);
    } catch {
      fail('Chưa mở được giọng đọc trên thiết bị này. Em hãy thử lại hoặc dùng trình duyệt khác.');
    }
  };

  return {
    setSegments(next: readonly NarrationSegment[]) {
      cancel();
      segments = next;
      emit({...INITIAL_SPEECH_STATE});
    },
    start() {
      if (disposed || !segments.length) return;
      cancel();
      emit({phase: 'playing', index: 0, error: ''});
      speakCurrent();
    },
    stop() {
      if (disposed) return;
      cancel();
      emit({...INITIAL_SPEECH_STATE});
    },
    pause() {
      if (disposed || !['playing', 'loading'].includes(state.phase)) return;
      // Native pause/resume is inconsistent on mobile. Resume the current short idea.
      cancel();
      emit({phase: 'paused'});
    },
    resume() {
      if (disposed || state.phase !== 'paused') return;
      emit({phase: 'playing', error: ''});
      speakCurrent();
    },
    setRate(next: number) {
      if (disposed || !LESSON_SPEECH_RATES.some(value => value === next)) return;
      rate = next;
      if (state.phase === 'playing' || state.phase === 'loading') {
        cancel();
        speakCurrent();
      }
    },
    dispose() {
      disposed = true;
      cancel();
      segments = [];
    },
  };
}
