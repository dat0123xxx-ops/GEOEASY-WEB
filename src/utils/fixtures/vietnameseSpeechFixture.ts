// Browser API ports for state/race tests, not real audio or device verification.
export function makeVietnameseSpeechFixture() {
  const workers: any[] = [], contexts: any[] = [], sources: any[] = [], requests: any[] = [], events: string[] = [];
  let denyAudio = false;
  class WorkerMock {
    onmessage: ((event: any) => void) | null = null;
    onerror: (() => void) | null = null;
    terminated = false;
    constructor(public url: string) { workers.push(this); events.push('worker'); }
    postMessage(message: any) { requests.push(message); events.push('request'); }
    terminate() { this.terminated = true; }
    reply(patch: any = {}) { this.onmessage?.({data: {id: requests.at(-1)?.id, language: 'vi-VN', pcm: new Float32Array([0.1, -0.1]), sampleRate: 22050, ...patch}}); }
  }
  class ContextMock {
    closed = false;
    destination = {};
    constructor() { contexts.push(this); events.push('context'); }
    resume() { events.push('resume'); return denyAudio ? Promise.reject(Error('denied')) : Promise.resolve(); }
    close() { this.closed = true; return Promise.resolve(); }
    createBuffer(_channels: number, length: number) { return {getChannelData: () => new Float32Array(length)}; }
    createBufferSource() {
      const source: any = {onended: null, stopped: false, disconnected: false, started: false,
        connect() {}, disconnect() { source.disconnected = true; }, stop() { source.stopped = true; }, start() { source.started = true; }};
      sources.push(source); return source;
    }
  }
  const host = {Worker: WorkerMock, AudioContext: ContextMock,
    get speechSynthesis() { throw Error('Native English speech must never be accessed'); },
  } as unknown as Window;
  return {host, workers, contexts, sources, requests, events, denyAudio() { denyAudio = true; }};
}
