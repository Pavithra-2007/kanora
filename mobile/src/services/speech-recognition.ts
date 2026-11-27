export type SpeechRecognitionCallbacks = {
  onTranscript: (transcript: string) => void;
  onError: (message: string) => void;
  onEnd: () => void;
};

export function isSpeechRecognitionAvailable() {
  return false;
}

export function startSpeechRecognition(callbacks: SpeechRecognitionCallbacks, _language: 'en-US' | 'ja-JP' = 'en-US') {
  callbacks.onError('Microphone dictation is not available in this app build. You can type your message and listen to Sakura replies.');
  callbacks.onEnd();
  return { stop() {} };
}
