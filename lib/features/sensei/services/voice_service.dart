import 'package:flutter_tts/flutter_tts.dart';
import 'package:speech_to_text/speech_to_text.dart';

class SakuraVoiceService {
  SakuraVoiceService({SpeechToText? speech, FlutterTts? tts})
      : _speech = speech ?? SpeechToText(),
        _tts = tts ?? FlutterTts();

  final SpeechToText _speech;
  final FlutterTts _tts;

  Future<bool> initialize() async {
    return _speech.initialize(onError: (_) {}, onStatus: (_) {});
  }

  bool get isListening => _speech.isListening;

  Future<bool> startListening(
      {required void Function(String text, bool finalResult) onResult}) async {
    if (!_speech.isAvailable) {
      final available = await initialize();
      if (!available) return false;
    }
    await _speech.listen(
      localeId: 'ja-JP',
      listenMode: ListenMode.dictation,
      partialResults: true,
      cancelOnError: true,
      onResult: (result) =>
          onResult(result.recognizedWords, result.finalResult),
    );
    return true;
  }

  Future<void> stopListening() => _speech.stop();

  Future<void> speakJapanese(String text) async {
    await _tts.setLanguage('ja-JP');
    await _tts.setSpeechRate(0.42);
    await _tts.setPitch(1.05);
    await _tts.speak(text);
  }

  Future<void> stopSpeaking() => _tts.stop();

  Future<void> dispose() async {
    await _speech.cancel();
    await _tts.stop();
  }
}
