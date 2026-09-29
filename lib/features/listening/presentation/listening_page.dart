import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:flutter_tts/flutter_tts.dart';
import 'package:go_router/go_router.dart';

import '../../../core/theme/kanora_colors.dart';
import '../../../core/widgets/kanora_card.dart';
import '../../../core/widgets/kanora_page.dart';
import '../../lessons/data/lessons_api.dart';
import '../../lessons/models/lesson_models.dart';

class ListeningPage extends StatefulWidget {
  const ListeningPage({super.key, this.lessonId});
  final String? lessonId;
  @override
  State<ListeningPage> createState() => _ListeningPageState();
}

class _ListeningPageState extends State<ListeningPage> {
  final LessonsApi _api = LessonsApi();
  final FlutterTts _tts = FlutterTts();
  LessonDetailData? _data;
  List<LessonSummary> _lessons = const [];
  List<LessonContentItem> _items = const [];
  int _index = 0;
  String? _selected;
  bool _loading = false;
  bool _speaking = false;
  String? _error;

  @override
  void initState() {
    super.initState();
    _tts.setLanguage('ja-JP');
    _tts.setSpeechRate(0.42);
    _tts.setPitch(1.0);
    _tts.setCompletionHandler(() {
      if (mounted) setState(() => _speaking = false);
    });
    widget.lessonId?.isNotEmpty == true
        ? _loadDeck(widget.lessonId!)
        : _loadLessons();
  }

  @override
  void dispose() {
    _tts.stop();
    super.dispose();
  }

  Future<void> _loadLessons() async {
    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      final lessons = await _api.fetchLessons();
      if (mounted) setState(() => _lessons = lessons);
    } catch (error) {
      if (mounted) setState(() => _error = _friendlyError(error));
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  Future<void> _loadDeck(String lessonId) async {
    setState(() {
      _loading = true;
      _error = null;
      _index = 0;
      _selected = null;
    });
    try {
      final data = await _api.fetchLesson(lessonId);
      final items = data.content
          .where((e) =>
              e.japaneseText.trim().isNotEmpty &&
              e.englishMeaning.trim().isNotEmpty)
          .toList();
      if (mounted)
        setState(() {
          _data = data;
          _items = items;
        });
    } catch (error) {
      if (mounted) setState(() => _error = _friendlyError(error));
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  Future<void> _speak() async {
    if (_items.isEmpty) return;
    setState(() => _speaking = true);
    await _tts.stop();
    await _tts.speak(_items[_index].japaneseText);
  }

  void _next() {
    if (_items.isEmpty) return;
    setState(() {
      _index = (_index + 1) % _items.length;
      _selected = null;
    });
  }

  void _previous() {
    if (_items.isEmpty) return;
    setState(() {
      _index = (_index - 1 + _items.length) % _items.length;
      _selected = null;
    });
  }

  String _friendlyError(Object error) {
    if (error is DioException) {
      final body = error.response?.data;
      if (body is Map && body['message'] is String)
        return body['message'] as String;
      if (error.type == DioExceptionType.connectionError)
        return 'Could not reach KANORA. Check that the backend is running.';
    }
    return 'We could not load listening practice right now.';
  }

  @override
  Widget build(BuildContext context) {
    if (_data != null && !_loading) return _game();
    return KanoraPage(
        title: 'Listening 🎧',
        subtitle: 'Listen to Japanese pronunciation and identify the meaning.',
        child: _loading
            ? const Center(
                child: Padding(
                    padding: EdgeInsets.all(30),
                    child: CircularProgressIndicator()))
            : Column(children: [
                if (_error != null)
                  _ErrorState(message: _error!, onRetry: _loadLessons),
                ..._lessons.map((lesson) => Padding(
                    padding: const EdgeInsets.only(bottom: 10),
                    child: KanoraCard(
                        onTap: () => _loadDeck(lesson.id),
                        child: Row(children: [
                          Container(
                              width: 46,
                              height: 46,
                              decoration: BoxDecoration(
                                  color: KanoraColors.softLavender,
                                  borderRadius: BorderRadius.circular(14)),
                              child: const Icon(Icons.headphones_rounded)),
                          const SizedBox(width: 12),
                          Expanded(
                              child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                Text('Listening · ${lesson.title}',
                                    style: const TextStyle(
                                        fontWeight: FontWeight.w800)),
                                const SizedBox(height: 3),
                                Text('Hear and understand N5 words',
                                    style:
                                        TextStyle(color: KanoraColors.mutedInk))
                              ])),
                          const Icon(Icons.arrow_forward_rounded)
                        ]))))
              ]));
  }

  Widget _game() {
    if (_items.isEmpty)
      return KanoraPage(
          title: 'Listening',
          subtitle: 'No listening-ready vocabulary is available yet.',
          child: FilledButton(
              onPressed: () => context.pop(), child: const Text('Go back')));
    final item = _items[_index];
    final options = <String>{
      item.englishMeaning,
      ..._items.map((e) => e.englishMeaning)
    }.where((e) => e.isNotEmpty).toList()
      ..shuffle();
    final visibleOptions = options.take(4).toList();
    return Scaffold(
        appBar: AppBar(title: Text('Listening · ${_data!.lesson.title}')),
        body: SafeArea(
            child: SingleChildScrollView(
                padding: const EdgeInsets.fromLTRB(20, 18, 20, 28),
                child: Column(children: [
                  Text('Question ${_index + 1} / ${_items.length}',
                      style: const TextStyle(fontWeight: FontWeight.w800)),
                  const SizedBox(height: 12),
                  LinearProgressIndicator(
                      value: (_index + 1) / _items.length, minHeight: 8),
                  const SizedBox(height: 24),
                  KanoraCard(
                      padding: const EdgeInsets.all(28),
                      child: Column(children: [
                        const Text('LISTEN',
                            style: TextStyle(
                                fontSize: 11,
                                letterSpacing: 2,
                                fontWeight: FontWeight.w800,
                                color: KanoraColors.rose)),
                        const SizedBox(height: 18),
                        InkWell(
                            onTap: _speak,
                            borderRadius: BorderRadius.circular(60),
                            child: Container(
                                width: 112,
                                height: 112,
                                decoration: BoxDecoration(
                                    color: KanoraColors.softPeach,
                                    shape: BoxShape.circle),
                                child: Icon(
                                    _speaking
                                        ? Icons.volume_up_rounded
                                        : Icons.play_arrow_rounded,
                                    size: 54))),
                        const SizedBox(height: 14),
                        Text(
                            _speaking
                                ? 'Sakura is speaking…'
                                : 'Tap the button to hear the Japanese word',
                            textAlign: TextAlign.center,
                            style:
                                const TextStyle(color: KanoraColors.mutedInk))
                      ])),
                  const SizedBox(height: 22),
                  const Align(
                      alignment: Alignment.centerLeft,
                      child: Text('What does it mean?',
                          style: TextStyle(
                              fontSize: 19, fontWeight: FontWeight.w800))),
                  const SizedBox(height: 12),
                  ...visibleOptions.map((option) => Padding(
                      padding: const EdgeInsets.only(bottom: 10),
                      child: _AnswerTile(
                          label: option,
                          selected: _selected == option,
                          correct: option == item.englishMeaning &&
                              _selected != null,
                          onTap: () => setState(() => _selected = option)))),
                  const SizedBox(height: 10),
                  Row(children: [
                    Expanded(
                        child: OutlinedButton.icon(
                            onPressed: _previous,
                            icon: const Icon(Icons.arrow_back_rounded),
                            label: const Text('Previous'))),
                    const SizedBox(width: 10),
                    Expanded(
                        child: FilledButton.icon(
                            onPressed: _next,
                            icon: const Icon(Icons.arrow_forward_rounded),
                            label: const Text('Next')))
                  ]),
                  const SizedBox(height: 12),
                  TextButton.icon(
                      onPressed: _speak,
                      icon: const Icon(Icons.volume_up_rounded),
                      label: const Text('Play again')),
                ]))));
  }
}

class _AnswerTile extends StatelessWidget {
  const _AnswerTile(
      {required this.label,
      required this.selected,
      required this.correct,
      required this.onTap});
  final String label;
  final bool selected;
  final bool correct;
  final VoidCallback onTap;
  @override
  Widget build(BuildContext context) => AnimatedContainer(
      duration: const Duration(milliseconds: 180),
      decoration: BoxDecoration(
          color: selected
              ? (correct ? KanoraColors.softGreen : KanoraColors.softPeach)
              : Colors.white,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(
              color: selected ? KanoraColors.rose : KanoraColors.border,
              width: selected ? 1.6 : 1)),
      child: InkWell(
          onTap: onTap,
          borderRadius: BorderRadius.circular(16),
          child: Padding(
              padding: const EdgeInsets.all(16),
              child: Row(children: [
                Expanded(
                    child: Text(label,
                        style: const TextStyle(fontWeight: FontWeight.w700))),
                if (selected)
                  Icon(correct
                      ? Icons.check_circle_rounded
                      : Icons.radio_button_checked_rounded)
              ]))));
}

class _ErrorState extends StatelessWidget {
  const _ErrorState({required this.message, required this.onRetry});
  final String message;
  final VoidCallback onRetry;
  @override
  Widget build(BuildContext context) => KanoraCard(
          child: Column(children: [
        Text(message),
        TextButton(onPressed: onRetry, child: const Text('Try again'))
      ]));
}
