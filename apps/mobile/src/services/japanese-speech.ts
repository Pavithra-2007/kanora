import * as Speech from 'expo-speech';

let japaneseVoicePromise: Promise<Speech.Voice | undefined> | undefined;

async function getJapaneseVoice() {
  japaneseVoicePromise ??= Speech.getAvailableVoicesAsync()
    .then((voices) => voices.find((voice) => voice.language.toLowerCase().startsWith('ja')))
    .catch(() => undefined);
  return japaneseVoicePromise;
}

/** Uses a Japanese voice installed on the device; no network request or API key is needed. */
export async function speakJapanese(
  text: string,
  callbacks: { onStart: () => void; onFinish: () => void },
) {
  const voice = await getJapaneseVoice();
  if (!voice) {
    throw new Error('No Japanese voice is available. Add a Japanese voice in your device text-to-speech settings.');
  }

  await Speech.stop();
  return new Promise<void>((resolve, reject) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      callbacks.onFinish();
      resolve();
    };
    Speech.speak(text, {
      language: voice.language,
      voice: voice.identifier,
      rate: 0.82,
      pitch: 1,
      onStart: callbacks.onStart,
      onDone: finish,
      onStopped: finish,
      onError: (error) => {
        if (settled) return;
        settled = true;
        callbacks.onFinish();
        reject(error);
      },
    });
  });
}

export function stopJapaneseSpeech() {
  return Speech.stop();
}
