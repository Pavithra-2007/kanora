import type { SpeechRecognitionCallbacks } from './speech-recognition';

type BrowserRecognitionResult = { 0: { transcript: string }; length: number };
type BrowserRecognitionEvent = { resultIndex: number; results: ArrayLike<BrowserRecognitionResult> };
type BrowserRecognitionError = { error: string };
type BrowserRecognition = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: BrowserRecognitionEvent) => void) | null;
  onerror: ((event: BrowserRecognitionError) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type BrowserRecognitionConstructor = new () => BrowserRecognition;
type SpeechWindow = Window & {
  SpeechRecognition?: BrowserRecognitionConstructor;
  webkitSpeechRecognition?: BrowserRecognitionConstructor;
};

function recognitionConstructor() {
  if (typeof window === 'undefined') return undefined;
  const host = window as SpeechWindow;
  return host.SpeechRecognition ?? host.webkitSpeechRecognition;
}

export function isSpeechRecognitionAvailable() {
  return Boolean(recognitionConstructor());
}

export function startSpeechRecognition(callbacks: SpeechRecognitionCallbacks, language: 'en-US' | 'ja-JP' = 'en-US') {
  const Constructor = recognitionConstructor();
  if (!Constructor) {
    callbacks.onError('Voice dictation is not available in this browser. You can type your message instead.');
    callbacks.onEnd();
    return { stop() {} };
  }

  const recognition = new Constructor();
  recognition.lang = language;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onresult = (event) => {
    const transcript = event.results[event.resultIndex]?.[0]?.transcript?.trim();
    if (transcript) callbacks.onTranscript(transcript);
  };
  recognition.onerror = (event) => {
    callbacks.onError(event.error === 'not-allowed'
      ? 'Allow microphone access in your browser to dictate a question.'
      : 'Voice dictation stopped. Please try again or type your question.');
  };
  recognition.onend = callbacks.onEnd;
  try {
    recognition.start();
  } catch {
    callbacks.onError('Voice dictation could not start. Please try again or type your question.');
    callbacks.onEnd();
  }
  return { stop: () => recognition.stop() };
}
