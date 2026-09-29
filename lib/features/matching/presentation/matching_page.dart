import 'dart:math';

import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../core/theme/kanora_colors.dart';
import '../../../core/widgets/kanora_card.dart';
import '../../../core/widgets/kanora_page.dart';
import '../../lessons/data/lessons_api.dart';
import '../../lessons/models/lesson_models.dart';

class MatchingPage extends StatefulWidget {
  const MatchingPage({super.key, this.lessonId});
  final String? lessonId;

  @override
  State<MatchingPage> createState() => _MatchingPageState();
}

class _MatchingPageState extends State<MatchingPage> {
  final LessonsApi _api = LessonsApi();
  LessonDetailData? _data;
  List<LessonSummary> _lessons = const [];
  List<LessonContentItem> _items = const [];
  List<LessonContentItem> _round = const [];
  String? _selectedJapanese;
  String? _selectedEnglish;
  final Set<String> _matched = {};
  int _mistakes = 0;
  int _score = 0;
  bool _loading = false;
  String? _error;

  @override
  void initState() {
    super.initState();
    widget.lessonId?.isNotEmpty == true
        ? _loadDeck(widget.lessonId!)
        : _loadLessons();
  }

  Future<void> _loadLessons() async {
    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      final lessons = await _api.fetchLessons();
      if (!mounted) return;
      setState(() => _lessons = lessons);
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
      _matched.clear();
      _score = 0;
      _mistakes = 0;
      _selectedJapanese = null;
      _selectedEnglish = null;
    });
    try {
      final data = await _api.fetchLesson(lessonId);
      final items = data.content
          .where((e) =>
              e.japaneseText.trim().isNotEmpty &&
              e.englishMeaning.trim().isNotEmpty)
          .toList();
      items.shuffle(Random());
      if (!mounted) return;
      setState(() {
        _data = data;
        _items = items;
        _round = items.take(min(6, items.length)).toList();
      });
    } catch (error) {
      if (mounted) setState(() => _error = _friendlyError(error));
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  void _selectJapanese(LessonContentItem item) {
    if (_matched.contains(item.id)) return;
    setState(() => _selectedJapanese = item.id);
    _checkPair();
  }

  void _selectEnglish(LessonContentItem item) {
    if (_matched.contains(item.id)) return;
    setState(() => _selectedEnglish = item.id);
    _checkPair();
  }

  void _checkPair() {
    if (_selectedJapanese == null || _selectedEnglish == null) return;
    if (_selectedJapanese == _selectedEnglish) {
      setState(() {
        _matched.add(_selectedJapanese!);
        _score += 10;
        _selectedJapanese = null;
        _selectedEnglish = null;
      });
      if (_matched.length == _round.length) _showRoundComplete();
    } else {
      setState(() => _mistakes++);
      Future.delayed(const Duration(milliseconds: 450), () {
        if (!mounted) return;
        setState(() {
          _selectedJapanese = null;
          _selectedEnglish = null;
        });
      });
    }
  }

  void _newRound() {
    final pool = [..._items]..shuffle(Random());
    setState(() {
      _round = pool.take(min(6, pool.length)).toList();
      _matched.clear();
      _selectedJapanese = null;
      _selectedEnglish = null;
    });
  }

  void _showRoundComplete() {
    Future.delayed(const Duration(milliseconds: 250), () {
      if (!mounted) return;
      showDialog<void>(
        context: context,
        builder: (_) => AlertDialog(
          title: const Text('🌸 Round complete!'),
          content: Text(
              'You matched ${_round.length} words. Score: $_score\nMistakes: $_mistakes'),
          actions: [
            TextButton(
                onPressed: () => Navigator.pop(context),
                child: const Text('Done')),
            FilledButton(
                onPressed: () {
                  Navigator.pop(context);
                  _newRound();
                },
                child: const Text('Next round')),
          ],
        ),
      );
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
    return 'We could not load the matching game right now.';
  }

  @override
  Widget build(BuildContext context) {
    if (_data != null && !_loading) return _game();
    return KanoraPage(
      title: 'Matching 🌸',
      subtitle: 'Match Japanese words with their English meanings.',
      child: _loading
          ? const Center(
              child: Padding(
                  padding: EdgeInsets.all(30),
                  child: CircularProgressIndicator()))
          : Column(
              children: [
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
                                    color: KanoraColors.softPeach,
                                    borderRadius: BorderRadius.circular(14)),
                                child: const Center(
                                    child: Text('あ',
                                        style: TextStyle(
                                            fontSize: 22,
                                            fontWeight: FontWeight.w800)))),
                            const SizedBox(width: 12),
                            Expanded(
                                child: Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                  Text('Matching · ${lesson.title}',
                                      style: const TextStyle(
                                          fontWeight: FontWeight.w800)),
                                  const SizedBox(height: 3),
                                  Text(lesson.category,
                                      style: const TextStyle(
                                          color: KanoraColors.mutedInk))
                                ])),
                            const Icon(Icons.arrow_forward_rounded),
                          ])),
                    )),
              ],
            ),
    );
  }

  Widget _game() {
    if (_round.isEmpty)
      return KanoraPage(
          title: 'Matching',
          subtitle: 'No vocabulary is available for this lesson yet.',
          child: FilledButton(
              onPressed: () => context.pop(), child: const Text('Go back')));
    final english = [..._round]
      ..shuffle(Random(_round.map((e) => e.id).join().hashCode));
    return Scaffold(
        appBar: AppBar(
            title: Text('Matching · ${_data!.lesson.title}'),
            actions: [
              IconButton(
                  onPressed: _newRound, icon: const Icon(Icons.refresh_rounded))
            ]),
        body: SafeArea(
          child: SingleChildScrollView(
              padding: const EdgeInsets.fromLTRB(20, 18, 20, 28),
              child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(children: [
                      Text('Score $_score',
                          style: const TextStyle(fontWeight: FontWeight.w800)),
                      const Spacer(),
                      Text('Mistakes $_mistakes',
                          style: const TextStyle(color: KanoraColors.mutedInk))
                    ]),
                    const SizedBox(height: 8),
                    Text('Match all ${_round.length} pairs',
                        style: const TextStyle(
                            fontSize: 21, fontWeight: FontWeight.w800)),
                    const SizedBox(height: 16),
                    Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Expanded(
                              child: Column(
                                  children: _round
                                      .map((item) => _MatchTile(
                                          label: item.japaneseText,
                                          selected:
                                              _selectedJapanese == item.id,
                                          matched: _matched.contains(item.id),
                                          onTap: () => _selectJapanese(item)))
                                      .toList())),
                          const SizedBox(width: 12),
                          Expanded(
                              child: Column(
                                  children: english
                                      .map((item) => _MatchTile(
                                          label: item.englishMeaning,
                                          selected: _selectedEnglish == item.id,
                                          matched: _matched.contains(item.id),
                                          onTap: () => _selectEnglish(item)))
                                      .toList())),
                        ]),
                    const SizedBox(height: 18),
                    KanoraCard(
                        child: Row(children: [
                      const Text('💡', style: TextStyle(fontSize: 24)),
                      const SizedBox(width: 10),
                      const Expanded(
                          child: Text(
                              'Choose one Japanese card and one English card. A correct pair stays matched.'))
                    ])),
                  ])),
        ));
  }
}

class _MatchTile extends StatelessWidget {
  const _MatchTile(
      {required this.label,
      required this.selected,
      required this.matched,
      required this.onTap});
  final String label;
  final bool selected;
  final bool matched;
  final VoidCallback onTap;
  @override
  Widget build(BuildContext context) => Padding(
      padding: const EdgeInsets.only(bottom: 10),
      child: AnimatedContainer(
          duration: const Duration(milliseconds: 180),
          width: double.infinity,
          constraints: const BoxConstraints(minHeight: 62),
          decoration: BoxDecoration(
              color: matched
                  ? KanoraColors.softGreen
                  : selected
                      ? KanoraColors.softPeach
                      : Colors.white,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(
                  color: selected ? KanoraColors.rose : KanoraColors.border,
                  width: selected ? 1.8 : 1)),
          child: InkWell(
              onTap: matched ? null : onTap,
              borderRadius: BorderRadius.circular(16),
              child: Padding(
                  padding: const EdgeInsets.all(14),
                  child: Row(children: [
                    Expanded(
                        child: Text(label,
                            textAlign: TextAlign.center,
                            style:
                                const TextStyle(fontWeight: FontWeight.w700))),
                    if (matched)
                      const Icon(Icons.check_circle_rounded, size: 19)
                  ])))));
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
