import React, {useEffect, useId, useMemo, useRef, useState} from 'react';
import {ChevronDown, Pause, Play, Volume2, VolumeX} from 'lucide-react';
import type {LessonDetailContent} from '../../../types/lessonEngine';
import {buildLessonNarration} from '../../../utils/lessonNarration';
import {chooseVietnameseVoice, createLessonSpeechPlayer, INITIAL_SPEECH_STATE, LESSON_SPEECH_RATES} from '../../../utils/lessonSpeech';
import './lessonAudio.css';

export function LessonAudioReader({lesson, mode, answers}: {
  lesson: LessonDetailContent;
  mode: 'detailed' | 'summary';
  answers: Readonly<Record<string, string>>;
}) {
  const segments = useMemo(() => buildLessonNarration(lesson, mode, answers), [lesson, mode, answers]);
  const player = useRef<ReturnType<typeof createLessonSpeechPlayer> | null>(null);
  const [capability, setCapability] = useState<'checking' | 'available' | 'unsupported'>('checking');
  const [hasVietnameseVoice, setHasVietnameseVoice] = useState<boolean | null>(null);
  const [reading, setReading] = useState(INITIAL_SPEECH_STATE);
  const [rate, setRate] = useState(1);
  const id = useId();

  useEffect(() => {
    if (!window.speechSynthesis || typeof window.SpeechSynthesisUtterance !== 'function') {
      setCapability('unsupported');
      return;
    }
    const synthesis = window.speechSynthesis;
    const updateVoices = () => {
      try {
        const voices = synthesis.getVoices();
        setHasVietnameseVoice(voices.length ? !!chooseVietnameseVoice(voices) : null);
      } catch { setHasVietnameseVoice(null); }
    };
    const current = createLessonSpeechPlayer(synthesis, text => new window.SpeechSynthesisUtterance(text), setReading);
    player.current = current;
    setCapability('available');
    updateVoices();
    synthesis.addEventListener?.('voiceschanged', updateVoices);
    const pauseWhenHidden = () => { if (document.hidden) current.pause(); };
    const stopOnPageHide = () => current.stop();
    document.addEventListener('visibilitychange', pauseWhenHidden);
    window.addEventListener('pagehide', stopOnPageHide);
    return () => {
      current.dispose();
      player.current = null;
      synthesis.removeEventListener?.('voiceschanged', updateVoices);
      document.removeEventListener('visibilitychange', pauseWhenHidden);
      window.removeEventListener('pagehide', stopOnPageHide);
    };
  }, []);
  useEffect(() => { player.current?.setSegments(segments); }, [segments]);

  const enabled = reading.phase === 'playing' || reading.phase === 'paused';
  const available = capability === 'available' && segments.length > 0;
  const status = capability === 'unsupported'
    ? 'Trình duyệt này chưa hỗ trợ đọc bài bằng giọng nói. Em vẫn có thể đọc nội dung bên dưới.'
    : reading.phase === 'playing' ? 'Đang đọc bài.'
    : reading.phase === 'paused' ? 'Đã tạm dừng. Tiếp tục sẽ đọc lại ý đang nghe.'
    : reading.phase === 'finished' ? 'Đã đọc xong các phần có thể nghe.'
    : 'Bấm biểu tượng loa để nghe bài. Nội dung chưa mở khóa chỉ đọc câu hỏi dẫn dắt.';

  return <section className="ge-lesson-audio" aria-labelledby={`${id}-title`}>
    <div className="ge-lesson-audio-heading">
      <strong id={`${id}-title`}>Nghe bài học</strong>
      <p id={`${id}-status`} role="status">{status}</p>
    </div>
    <div className="ge-lesson-audio-controls">
      <button type="button" className={`ge-button ${enabled ? 'ge-button-primary' : 'ge-button-quiet'}`}
        disabled={!available} aria-label="Bật hoặc tắt giọng đọc bài học" aria-pressed={enabled} aria-describedby={`${id}-status`}
        onClick={() => enabled ? player.current?.stop() : player.current?.start()}>
        {enabled ? <VolumeX size={19} aria-hidden="true"/> : <Volume2 size={19} aria-hidden="true"/>}
        {enabled ? 'Tắt giọng đọc' : reading.phase === 'finished' ? 'Nghe lại bài' : 'Nghe bài'}
      </button>
      {enabled && <button type="button" className="ge-button ge-button-quiet" onClick={() => reading.phase === 'paused' ? player.current?.resume() : player.current?.pause()}>
        {reading.phase === 'paused' ? <Play size={17} aria-hidden="true"/> : <Pause size={17} aria-hidden="true"/>}
        {reading.phase === 'paused' ? 'Tiếp tục đọc' : 'Tạm dừng'}
      </button>}
      <label className="ge-lesson-audio-rate" htmlFor={`${id}-rate`}>Tốc độ
        <span className="ge-lesson-audio-select"><select id={`${id}-rate`} value={rate} disabled={!available} onChange={event => {
          const next = Number(event.target.value);
          setRate(next);
          player.current?.setRate(next);
        }}>{LESSON_SPEECH_RATES.map(value => <option key={value} value={value}>{value === 0.8 ? 'Chậm · 0,8×' : value === 1 ? 'Vừa · 1×' : 'Nhanh · 1,2×'}</option>)}</select><ChevronDown size={16} aria-hidden="true"/></span>
      </label>
    </div>
    {enabled && <p className="ge-lesson-audio-position" aria-live="off">{segments[reading.index]?.label}<span>Đoạn {Math.min(reading.index + 1, segments.length)}/{segments.length}</span></p>}
    {reading.error && <p className="ge-lesson-audio-notice" role="alert">{reading.error}</p>}
    {available && hasVietnameseVoice === false && <p className="ge-lesson-audio-notice">Chưa tìm thấy giọng tiếng Việt. Có thể cần thêm tiếng Việt trong cài đặt giọng nói của thiết bị.</p>}
  </section>;
}
