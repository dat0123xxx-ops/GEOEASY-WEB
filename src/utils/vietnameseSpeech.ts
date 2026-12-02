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

/** Speech-port adapter backed exclusively by a bundled Vietnamese model. */
export function createVietnameseSpeech(host: Window = window) {
  let worker: Worker | undefined;
  let context: AudioContext | undefined;
  let source: AudioBufferSourceNode | undefined;
  let requestId = 0;
  let disposed = false;
  const cancel = () => {
    requestId++;
    if (source) {
      source.onended = null;
      try { source.stop(); } catch { /* Already ended. */ }
      source.disconnect();
      source = undefined;
    }
    worker?.terminate();
    worker = undefined;
    // Release the worker's model and WASM memory on pause/stop/navigation.
    if (context) void context.close().catch(() => {});
    context = undefined;
  };
  return {
    getVoices: () => [VIETNAMESE_VOICE],
    cancel,
    speak(utterance: SpeechSynthesisUtterance) {
      if (disposed) return;
      const id = ++requestId;
      const current = () => !disposed && id === requestId;
      const fail = (error: SpeechSynthesisErrorCode) => {
        if (!current()) return;
        cancel();
        utterance.onerror?.call(utterance, {error} as SpeechSynthesisErrorEvent);
      };
      try {
        const audioHost = host as Window & {AudioContext: typeof AudioContext; webkitAudioContext?: typeof AudioContext; Worker: typeof Worker};
        // Create/resume synchronously inside the student's click, before model
        // loading, to retain audio permission on Safari and mobile browsers.
        context ??= new (audioHost.AudioContext ?? audioHost.webkitAudioContext!)();
        const output = context;
        const resumed = output.resume();
        void resumed.catch(() => fail('not-allowed'));
        worker ??= new audioHost.Worker(`${VIETNAMESE_VOICE_BASE}reader-worker.js`);
        worker.onerror = () => fail('synthesis-unavailable');
        worker.onmessage = async event => {
          if (!current() || event.data?.id !== id) return;
          if (event.data.error) { fail('synthesis-failed'); return; }
          const {pcm, sampleRate, language} = event.data;
          if (language !== 'vi-VN' || !(pcm instanceof Float32Array) || !pcm.length || sampleRate !== 22050) {
            fail('language-unavailable'); return;
          }
          try {
            await resumed;
            if (!current()) return;
            const buffer = output.createBuffer(1, pcm.length, sampleRate);
            buffer.getChannelData(0).set(pcm);
            source = output.createBufferSource();
            source.buffer = buffer;
            source.connect(output.destination);
            source.onended = () => {
              if (!current()) return;
              source?.disconnect();
              source = undefined;
              utterance.onend?.call(utterance, {} as SpeechSynthesisEvent);
            };
            source.start();
            utterance.onstart?.call(utterance, {} as SpeechSynthesisEvent);
          } catch { fail('audio-busy'); }
        };
        worker.postMessage({id, text: utterance.text, rate: utterance.rate});
      } catch { fail('synthesis-unavailable'); }
    },
    dispose() { disposed = true; cancel(); },
  };
}
