import 'dart:math';

import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../core/theme/kanora_colors.dart';
import '../../../core/widgets/kanora_card.dart';
import '../../../core/widgets/kanora_page.dart';
import '../../lessons/data/lessons_api.dart';
import '../../lessons/models/lesson_models.dart';

class FlashcardsPage extends StatefulWidget {
  const FlashcardsPage({super.key, this.lessonId});
  final String? lessonId;

  @override
  State<FlashcardsPage> createState() => _FlashcardsPageState();
}

class _FlashcardsPageState extends State<FlashcardsPage> {
  final LessonsApi _api = LessonsApi();
  LessonDetailData? _data;
  List<LessonSummary> _lessons = const [];
  List<LessonContentItem> _cards = const [];
  bool _loading = false;
  bool _flipped = false;
  int _index = 0;
  String? _error;

  @override
  void initState() {
    super.initState();
    if (widget.lessonId != null && widget.lessonId!.isNotEmpty) {
      _loadDeck(widget.lessonId!);
    } else {
      _loadLessons();
    }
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
      if (!mounted) return;
      setState(() => _error = _friendlyError(error));
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  Future<void> _loadDeck(String lessonId) async {
    setState(() {
      _loading = true;
      _error = null;
      _flipped = false;
      _index = 0;
    });
    try {
      final data = await _api.fetchLesson(lessonId);
      final cards = data.content
          .where((item) =>
              item.japaneseText.trim().isNotEmpty ||
              item.englishMeaning.trim().isNotEmpty)
          .toList();
      if (!mounted) return;
      setState(() {
        _data = data;
        _cards = cards;
      });
    } catch (error) {
      if (!mounted) return;
      setState(() => _error = _friendlyError(error));
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  void _flip() => setState(() => _flipped = !_flipped);

  void _next() {
    if (_cards.isEmpty) return;
    setState(() {
      _index = (_index + 1) % _cards.length;
      _flipped = false;
    });
  }

  void _previous() {
    if (_cards.isEmpty) return;
    setState(() {
      _index = (_index - 1 + _cards.length) % _cards.length;
      _flipped = false;
    });
  }

  void _shuffle() {
    if (_cards.length < 2) return;
    final shuffled = [..._cards]..shuffle(Random());
    setState(() {
      _cards = shuffled;
      _index = 0;
      _flipped = false;
    });
  }

  String _friendlyError(Object error) {
    if (error is DioException) {
      final body = error.response?.data;
      if (body is Map && body['message'] is String)
        return body['message'] as String;
      if (error.type == DioExceptionType.connectionError) {
        return 'Could not reach KANORA. Check that the backend is running.';
      }
    }
    return 'We could not load the flashcards right now.';
  }

  @override
  Widget build(BuildContext context) {
    if (_data != null && !_loading) return _buildDeck(context);
    return _buildPicker(context);
  }

  Widget _buildPicker(BuildContext context) {
    return KanoraPage(
      title: 'Flashcards 🌸',
      subtitle: 'Review Japanese words quickly and build recall.',
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          KanoraCard(
            padding: const EdgeInsets.all(18),
            child: Row(
              children: [
                Container(
                  width: 50,
                  height: 50,
                  decoration: BoxDecoration(
                    color: KanoraColors.softPeach,
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: const Center(
                      child: Text('単語',
                          style: TextStyle(fontWeight: FontWeight.w800))),
                ),
                const SizedBox(width: 12),
                const Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('Vocabulary review',
                          style: TextStyle(
                              fontSize: 16, fontWeight: FontWeight.w800)),
                      SizedBox(height: 4),
                      Text(
                          'Tap a card to reveal the meaning, then move at your own pace.'),
                    ],
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
          if (_loading)
            const Center(
                child: Padding(
                    padding: EdgeInsets.all(30),
                    child: CircularProgressIndicator()))
          else if (_error != null)
            _ErrorState(message: _error!, onRetry: _loadLessons)
          else if (_lessons.isEmpty)
            const KanoraCard(child: Text('No N5 lessons are available yet.'))
          else ...[
            const Text('Choose a deck',
                style: TextStyle(fontSize: 19, fontWeight: FontWeight.w800)),
            const SizedBox(height: 10),
            ..._lessons.map(
              (lesson) => Padding(
                padding: const EdgeInsets.only(bottom: 10),
                child: KanoraCard(
                  onTap: () => _loadDeck(lesson.id),
                  child: Row(
                    children: [
                      Container(
                        width: 46,
                        height: 46,
                        decoration: BoxDecoration(
                            color: KanoraColors.softLavender,
                            borderRadius: BorderRadius.circular(14)),
                        child: const Center(
                            child: Text('あ',
                                style: TextStyle(
                                    fontSize: 22,
                                    fontWeight: FontWeight.w800))),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(lesson.title,
                                style: const TextStyle(
                                    fontWeight: FontWeight.w800)),
                            const SizedBox(height: 3),
                            Text(lesson.category,
                                style: const TextStyle(
                                    color: KanoraColors.mutedInk)),
                          ],
                        ),
                      ),
                      const Icon(Icons.style_outlined),
                    ],
                  ),
                ),
              ),
            ),
          ],
        ],
      ),
    );
  }

  Widget _buildDeck(BuildContext context) {
    final card = _cards.isEmpty ? null : _cards[_index];
    final progress = _cards.isEmpty ? 0.0 : (_index + 1) / _cards.length;

    return Scaffold(
      appBar: AppBar(
        title: Text(_data!.lesson.title),
        actions: [
          IconButton(
              onPressed: _shuffle,
              tooltip: 'Shuffle',
              icon: const Icon(Icons.shuffle_rounded)),
        ],
      ),
      body: RefreshIndicator(
        onRefresh: () => _loadDeck(_data!.lesson.id),
        child: KanoraPage(
          title: 'Flashcards',
          subtitle: 'Card ${_index + 1} of ${_cards.length}',
          child: card == null
              ? Column(
                  children: [
                    const KanoraCard(
                        child: Text(
                            'This lesson does not have flashcard-ready content yet.')),
                    const SizedBox(height: 12),
                    FilledButton.icon(
                        onPressed: () => context.pop(),
                        icon: const Icon(Icons.arrow_back),
                        label: const Text('Choose another deck')),
                  ],
                )
              : Column(
                  children: [
                    ClipRRect(
                      borderRadius: BorderRadius.circular(10),
                      child: LinearProgressIndicator(
                          value: progress, minHeight: 8),
                    ),
                    const SizedBox(height: 18),
                    GestureDetector(
                      onTap: _flip,
                      child: AnimatedSwitcher(
                        duration: const Duration(milliseconds: 280),
                        transitionBuilder: (child, animation) => FadeTransition(
                            opacity: animation,
                            child: ScaleTransition(
                                scale: animation, child: child)),
                        child: _FlashcardFace(
                          key: ValueKey('${card.id}-$_flipped'),
                          item: card,
                          flipped: _flipped,
                        ),
                      ),
                    ),
                    const SizedBox(height: 14),
                    Text(
                        _flipped
                            ? 'Tap to see the Japanese again'
                            : 'Tap the card to reveal the answer',
                        style: const TextStyle(color: KanoraColors.mutedInk)),
                    const SizedBox(height: 18),
                    Row(
                      children: [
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
                                label: const Text('Next'))),
                      ],
                    ),
                    const SizedBox(height: 12),
                    TextButton.icon(
                        onPressed: _shuffle,
                        icon: const Icon(Icons.shuffle_rounded),
                        label: const Text('Shuffle this deck')),
                  ],
                ),
        ),
      ),
    );
  }
}

class _FlashcardFace extends StatelessWidget {
  const _FlashcardFace({super.key, required this.item, required this.flipped});
  final LessonContentItem item;
  final bool flipped;

  @override
  Widget build(BuildContext context) {
    return Container(
      key: key,
      width: double.infinity,
      constraints: const BoxConstraints(minHeight: 370),
      padding: const EdgeInsets.all(28),
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [
            KanoraColors.softPeach,
            Colors.white,
            KanoraColors.softLavender
          ],
        ),
        borderRadius: BorderRadius.circular(28),
        border: Border.all(color: KanoraColors.border),
        boxShadow: const [
          BoxShadow(
              blurRadius: 18, offset: Offset(0, 8), color: Color(0x14000000))
        ],
      ),
      child: Center(
        child: AnimatedSwitcher(
          duration: const Duration(milliseconds: 220),
          child: flipped ? _answer() : _question(),
        ),
      ),
    );
  }

  Widget _question() => Column(
        key: const ValueKey('question'),
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Text('JAPANESE',
              style: TextStyle(
                  fontSize: 11,
                  letterSpacing: 2,
                  fontWeight: FontWeight.w800,
                  color: KanoraColors.rose)),
          const SizedBox(height: 20),
          Text(item.japaneseText,
              textAlign: TextAlign.center,
              style: const TextStyle(
                  fontSize: 48,
                  fontWeight: FontWeight.w800,
                  color: KanoraColors.ink)),
          if (item.hiragana.isNotEmpty) ...[
            const SizedBox(height: 10),
            Text(item.hiragana,
                style: const TextStyle(
                    fontSize: 21, color: KanoraColors.mutedInk)),
          ],
          if (item.romaji.isNotEmpty) ...[
            const SizedBox(height: 6),
            Text(item.romaji,
                style: const TextStyle(
                    fontSize: 16,
                    fontStyle: FontStyle.italic,
                    color: KanoraColors.rose)),
          ],
        ],
      );

  Widget _answer() => Column(
        key: const ValueKey('answer'),
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Text('MEANING',
              style: TextStyle(
                  fontSize: 11,
                  letterSpacing: 2,
                  fontWeight: FontWeight.w800,
                  color: KanoraColors.green)),
          const SizedBox(height: 20),
          Text(
              item.englishMeaning.isEmpty
                  ? 'Meaning not added yet'
                  : item.englishMeaning,
              textAlign: TextAlign.center,
              style: const TextStyle(
                  fontSize: 28,
                  fontWeight: FontWeight.w800,
                  color: KanoraColors.ink)),
          if (item.exampleSentence.isNotEmpty) ...[
            const SizedBox(height: 24),
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(15),
              decoration: BoxDecoration(
                  color: Colors.white.withValues(alpha: 0.72),
                  borderRadius: BorderRadius.circular(16)),
              child: Column(
                children: [
                  Text(item.exampleSentence,
                      textAlign: TextAlign.center,
                      style: const TextStyle(
                          fontSize: 17, fontWeight: FontWeight.w700)),
                  if (item.exampleTranslation.isNotEmpty) ...[
                    const SizedBox(height: 5),
                    Text(item.exampleTranslation,
                        textAlign: TextAlign.center,
                        style: const TextStyle(color: KanoraColors.mutedInk)),
                  ],
                ],
              ),
            ),
          ],
        ],
      );
}

class _ErrorState extends StatelessWidget {
  const _ErrorState({required this.message, required this.onRetry});
  final String message;
  final VoidCallback onRetry;

  @override
  Widget build(BuildContext context) => KanoraCard(
        child: Column(
          children: [
            const Text('🌸', style: TextStyle(fontSize: 36)),
            const SizedBox(height: 8),
            Text(message, textAlign: TextAlign.center),
            const SizedBox(height: 10),
            FilledButton(onPressed: onRetry, child: const Text('Try again')),
          ],
        ),
      );
}
