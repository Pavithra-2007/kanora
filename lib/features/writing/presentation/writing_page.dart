import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../core/theme/kanora_colors.dart';
import '../../../core/widgets/kanora_card.dart';
import '../../../core/widgets/kanora_page.dart';
import '../../lessons/data/lessons_api.dart';
import '../../lessons/models/lesson_models.dart';

class WritingPage extends StatefulWidget {
  const WritingPage({super.key, this.lessonId});
  final String? lessonId;

  @override
  State<WritingPage> createState() => _WritingPageState();
}

class _WritingPageState extends State<WritingPage> {
  final LessonsApi _api = LessonsApi();
  final TextEditingController _controller = TextEditingController();
  final FocusNode _focusNode = FocusNode();
  List<LessonSummary> _lessons = [];
  LessonDetailData? _detail;
  int _index = 0;
  bool _loading = true;
  bool _checking = false;
  bool _revealed = false;
  bool? _correct;
  String? _error;
  int _score = 0;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _controller.dispose();
    _focusNode.dispose();
    super.dispose();
  }

  Future<void> _load() async {
    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      if (widget.lessonId != null) {
        _detail = await _api.fetchLesson(widget.lessonId!);
      } else {
        _lessons = await _api.fetchLessons();
      }
    } catch (e) {
      _error = _friendlyError(e);
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  Future<void> _start(String id) async {
    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      _detail = await _api.fetchLesson(id);
      _index = 0;
      _score = 0;
      _resetQuestion();
    } catch (e) {
      _error = _friendlyError(e);
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  List<LessonContentItem> get _items =>
      (_detail?.content ?? const <LessonContentItem>[])
          .where((item) =>
              item.japaneseText.trim().isNotEmpty &&
              item.englishMeaning.trim().isNotEmpty)
          .toList();

  LessonContentItem? get _current =>
      _items.isEmpty ? null : _items[_index.clamp(0, _items.length - 1)];

  void _resetQuestion() {
    _controller.clear();
    _revealed = false;
    _correct = null;
    _focusNode.requestFocus();
    if (mounted) setState(() {});
  }

  void _checkAnswer() {
    final item = _current;
    if (item == null || _checking || _correct != null) return;
    final answer = _controller.text.trim();
    if (answer.isEmpty) return;
    setState(() => _checking = true);
    final accepted = <String>{
      item.japaneseText.trim(),
      item.hiragana.trim(),
    }..removeWhere((e) => e.isEmpty);
    final ok = accepted.any((value) => value == answer);
    setState(() {
      _correct = ok;
      _checking = false;
      if (ok) _score++;
    });
  }

  void _next() {
    if (_index >= _items.length - 1) {
      showDialog<void>(
        context: context,
        builder: (context) => AlertDialog(
          title: const Text('Writing practice complete 🌸'),
          content: Text('You got $_score out of ${_items.length} correct.'),
          actions: [
            TextButton(
                onPressed: () {
                  Navigator.pop(context);
                  _index = 0;
                  _score = 0;
                  _resetQuestion();
                },
                child: const Text('Retry')),
            FilledButton(
                onPressed: () {
                  Navigator.pop(context);
                  context.go('/practice');
                },
                child: const Text('Done')),
          ],
        ),
      );
      return;
    }
    setState(() => _index++);
    _resetQuestion();
  }

  String _friendlyError(Object error) {
    if (error is DioException) {
      final body = error.response?.data;
      if (body is Map && body['message'] is String)
        return body['message'] as String;
      if (error.type == DioExceptionType.connectionError)
        return 'Could not reach KANORA. Make sure the backend is running.';
    }
    return 'Something went wrong. Please try again.';
  }

  @override
  Widget build(BuildContext context) {
    if (_loading)
      return const Scaffold(
          body: SafeArea(child: Center(child: CircularProgressIndicator())));
    if (_detail == null) {
      return KanoraPage(
        title: 'Writing Practice ✍️',
        subtitle: 'Type the Japanese answer and build your recall skills.',
        child: Column(children: [
          if (_error != null) _ErrorBanner(message: _error!),
          ..._lessons.map((lesson) => Padding(
                padding: const EdgeInsets.only(bottom: 10),
                child: KanoraCard(
                  onTap: () => _start(lesson.id),
                  child: Row(children: [
                    Container(
                        width: 46,
                        height: 46,
                        decoration: BoxDecoration(
                            color: KanoraColors.softPeach,
                            borderRadius: BorderRadius.circular(14)),
                        child: const Center(
                            child: Text('書',
                                style: TextStyle(
                                    fontSize: 22,
                                    fontWeight: FontWeight.w800)))),
                    const SizedBox(width: 12),
                    Expanded(
                        child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                          Text(lesson.title,
                              style:
                                  const TextStyle(fontWeight: FontWeight.w800)),
                          const SizedBox(height: 3),
                          Text(lesson.description,
                              maxLines: 2, overflow: TextOverflow.ellipsis)
                        ])),
                    const Icon(Icons.arrow_forward_rounded),
                  ]),
                ),
              )),
        ]),
      );
    }

    if (_items.isEmpty) {
      return KanoraPage(
          title: 'Writing Practice',
          child: KanoraCard(
              child: Column(children: [
            const Text('No writing-ready vocabulary in this lesson yet.'),
            TextButton(
                onPressed: () => context.go('/practice'),
                child: const Text('Back to practice'))
          ])));
    }

    final item = _current!;
    final progress = (_index + 1) / _items.length;
    return KanoraPage(
      title: 'Writing Practice ✍️',
      subtitle: _detail!.lesson.title,
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Row(children: [
          Text('Question ${_index + 1}/${_items.length}',
              style: const TextStyle(fontWeight: FontWeight.w800)),
          const Spacer(),
          Text('Score $_score',
              style: const TextStyle(
                  fontWeight: FontWeight.w800, color: KanoraColors.rose))
        ]),
        const SizedBox(height: 8),
        ClipRRect(
            borderRadius: BorderRadius.circular(10),
            child: LinearProgressIndicator(value: progress, minHeight: 8)),
        const SizedBox(height: 18),
        KanoraCard(
            padding: const EdgeInsets.all(24),
            child: Column(children: [
              const Text('What is this in Japanese?',
                  style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
              const SizedBox(height: 12),
              Text(item.englishMeaning,
                  textAlign: TextAlign.center,
                  style: const TextStyle(
                      fontSize: 27, fontWeight: FontWeight.w900)),
              if (item.romaji.isNotEmpty) ...[
                const SizedBox(height: 8),
                Text('Hint: ${item.romaji}',
                    style: const TextStyle(color: KanoraColors.mutedInk))
              ],
            ])),
        const SizedBox(height: 16),
        TextField(
          controller: _controller,
          focusNode: _focusNode,
          enabled: _correct == null,
          textAlign: TextAlign.center,
          style: const TextStyle(fontSize: 25, fontWeight: FontWeight.w800),
          decoration: InputDecoration(
              hintText: '日本語',
              prefixIcon: const Icon(Icons.edit_rounded),
              suffixIcon: IconButton(
                  onPressed: () => _controller.clear(),
                  icon: const Icon(Icons.clear_rounded))),
          onSubmitted: (_) => _checkAnswer(),
        ),
        const SizedBox(height: 12),
        Row(children: [
          Expanded(
              child: OutlinedButton.icon(
                  onPressed: _correct == null
                      ? () => setState(() => _revealed = true)
                      : null,
                  icon: const Icon(Icons.lightbulb_outline),
                  label: const Text('Show answer'))),
          const SizedBox(width: 10),
          Expanded(
              child: FilledButton.icon(
                  onPressed:
                      _correct == null && !_checking ? _checkAnswer : null,
                  icon: const Icon(Icons.check_rounded),
                  label: const Text('Check'))),
        ]),
        if (_revealed || _correct != null) ...[
          const SizedBox(height: 16),
          Container(
              width: double.infinity,
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                  color: _correct == true
                      ? KanoraColors.softGreen
                      : KanoraColors.softPeach,
                  borderRadius: BorderRadius.circular(18)),
              child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                        _correct == true
                            ? 'Correct! 🌸'
                            : (_revealed ? 'Answer' : 'Not quite'),
                        style: const TextStyle(
                            fontWeight: FontWeight.w900, fontSize: 17)),
                    const SizedBox(height: 6),
                    Text(item.japaneseText,
                        style: const TextStyle(
                            fontSize: 27, fontWeight: FontWeight.w900)),
                    if (item.hiragana.isNotEmpty &&
                        item.hiragana != item.japaneseText)
                      Text(item.hiragana),
                    if (item.exampleSentence.isNotEmpty) ...[
                      const SizedBox(height: 10),
                      Text(item.exampleSentence,
                          style: const TextStyle(fontWeight: FontWeight.w700)),
                      if (item.exampleTranslation.isNotEmpty)
                        Text(item.exampleTranslation)
                    ],
                  ])),
        ],
        if (_correct != null) ...[
          const SizedBox(height: 16),
          SizedBox(
              width: double.infinity,
              child: FilledButton.icon(
                  onPressed: _next,
                  icon: Icon(_index == _items.length - 1
                      ? Icons.flag_rounded
                      : Icons.arrow_forward_rounded),
                  label: Text(_index == _items.length - 1 ? 'Finish' : 'Next')))
        ],
      ]),
    );
  }
}

class _ErrorBanner extends StatelessWidget {
  const _ErrorBanner({required this.message});
  final String message;
  @override
  Widget build(BuildContext context) => Container(
      width: double.infinity,
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
          color: const Color(0xFFFFE4E4),
          borderRadius: BorderRadius.circular(16)),
      child: Text(message));
}
