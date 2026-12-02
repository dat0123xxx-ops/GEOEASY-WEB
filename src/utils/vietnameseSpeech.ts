export const VIETNAMESE_VOICE_BASE = '/assets/geoeasy/voice/vi-v1/';
export const VIETNAMESE_VOICE = {
  voiceURI: 'geoeasy:vi-v1', name: 'Tiếng Việt · GEOEASY', lang: 'vi-VN',
  localService: true, default: true,
} as SpeechSynthesisVoice;

export function supportsVietnameseSpeech(host: Window = window): boolean {
  const audioHost = host as Window & {AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext; Worker?: typeof Worker};
  return typeof audioHost.Worker === 'function' && typeof WebAssembly === 'object'
    && typeof (audioHost.AudioContext ?? audioHost.webkitAudioContext) === 'function';
}

type VoiceAudio = {pcm: Float32Array; sampleRate: number};
const failure = (code: SpeechSynthesisErrorCode) => Object.assign(new Error(code), {code});

/** Keep only the current sound and one prepared idea, never a lesson recording. */
export function createVietnameseSpeech(host: Window = window) {
  let worker: Worker | undefined, context: AudioContext | undefined, source: AudioBufferSourceNode | undefined;
  let requestId = 0, jobId = 0, disposed = false;
  let prepared: {key: string; promise: Promise<VoiceAudio>} | undefined;
  const pending = new Map<number, {resolve: (audio: VoiceAudio) => void; reject: (error: Error) => void}>();
  const cancel = () => {
    requestId++;
    prepared = undefined;
    for (const job of pending.values()) job.reject(failure('canceled'));
    pending.clear();
    if (source) {
      source.onended = null;
      try { source.stop(); } catch { /* Already ended. */ }
      source.disconnect();
      source = undefined;
    }
    worker?.terminate(); worker = undefined;
    if (context) void context.close().catch(() => {});
    context = undefined;
  };
  const prepare = (text: string, rate: number) => {
    const key = `${rate}:${text}`;
    if (prepared?.key === key) return prepared.promise;
    const audioHost = host as Window & {Worker: typeof Worker};
    if (!worker) {
      const currentWorker = new audioHost.Worker(`${VIETNAMESE_VOICE_BASE}reader-worker.js?a=1`);
      worker = currentWorker;
      currentWorker.onerror = () => {
        if (worker !== currentWorker) return;
        for (const job of pending.values()) job.reject(failure('synthesis-unavailable'));
        pending.clear(); prepared = undefined;
        currentWorker.terminate(); worker = undefined;
      };
      currentWorker.onmessage = event => {
        if (worker !== currentWorker) return;
        const data = event.data, job = pending.get(data?.id);
        if (!job) return;
        pending.delete(data.id);
        if (data.error) { job.reject(failure('synthesis-failed')); return; }
        const {pcm, sampleRate, language} = data;
        if (language !== 'vi-VN' || !(pcm instanceof Float32Array) || !pcm.length || pcm.length > 22050 * 90 || !pcm.every(Number.isFinite) || sampleRate !== 22050) {
          job.reject(failure('language-unavailable')); return;
        }
        job.resolve({pcm, sampleRate});
      };
    }
    const id = ++jobId;
    const promise = new Promise<VoiceAudio>((resolve, reject) => {
      pending.set(id, {resolve, reject});
      try { worker!.postMessage({id, text, rate}); }
      catch { pending.delete(id); reject(failure('synthesis-unavailable')); }
    });
    // A prepared next idea may be cancelled without ever being played.
    void promise.catch(() => { if (prepared?.promise === promise) prepared = undefined; });
    prepared = {key, promise};
    return promise;
  };
  return {
    getVoices: () => [VIETNAMESE_VOICE],
    cancel,
    prefetch(text: string, rate: number) {
      if (!disposed && context && pending.size === 0) {
        try { void prepare(text, rate).catch(() => {}); } catch { /* Retry on demand. */ }
      }
    },
    speak(utterance: SpeechSynthesisUtterance) {
      if (disposed) return;
      const id = ++requestId, current = () => !disposed && id === requestId;
      const fail = (error: SpeechSynthesisErrorCode) => {
        if (!current()) return;
        cancel();
        utterance.onerror?.call(utterance, {error} as SpeechSynthesisErrorEvent);
      };
      try {
        const audioHost = host as Window & {AudioContext: typeof AudioContext; webkitAudioContext?: typeof AudioContext};
        // Retain the click's audio permission before awaiting model preparation.
        context ??= new (audioHost.AudioContext ?? audioHost.webkitAudioContext!)();
        const output = context, resumed = output.resume();
        void resumed.catch(() => fail('not-allowed'));
        void prepare(utterance.text, utterance.rate).then(async ({pcm, sampleRate}) => {
          await resumed;
          if (!current()) return;
          const buffer = output.createBuffer(1, pcm.length, sampleRate);
          buffer.getChannelData(0).set(pcm);
          source = output.createBufferSource(); source.buffer = buffer; source.connect(output.destination);
          source.onended = () => {
            if (!current()) return;
            source?.disconnect(); source = undefined;
            utterance.onend?.call(utterance, {} as SpeechSynthesisEvent);
          };
          source.start();
          utterance.onstart?.call(utterance, {} as SpeechSynthesisEvent);
        }).catch(error => fail(error?.code ?? 'audio-busy'));
      } catch { fail('synthesis-unavailable'); }
    },
    dispose() { disposed = true; cancel(); },
  };
}
