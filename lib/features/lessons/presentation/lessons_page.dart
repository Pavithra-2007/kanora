import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../core/theme/kanora_colors.dart';
import '../../../core/widgets/kanora_card.dart';
import '../../../core/widgets/kanora_page.dart';
import '../data/lessons_api.dart';
import '../models/lesson_models.dart';

class LessonsPage extends StatefulWidget {
  const LessonsPage({super.key});

  @override
  State<LessonsPage> createState() => _LessonsPageState();
}

class _LessonsPageState extends State<LessonsPage> {
  final LessonsApi _api = LessonsApi();
  List<LessonSummary> _lessons = const [];
  bool _loading = true;
  String? _error;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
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

  String _friendlyError(Object error) {
    if (error is DioException) {
      final data = error.response?.data;
      if (data is Map && data['message'] is String)
        return data['message'] as String;
      if (error.type == DioExceptionType.connectionError)
        return 'Could not reach KANORA. Make sure the backend is running.';
    }
    return 'We could not load the lessons right now.';
  }

  @override
  Widget build(BuildContext context) {
    return RefreshIndicator(
      onRefresh: _load,
      color: KanoraColors.rose,
      child: KanoraPage(
        title: 'Learn Japanese',
        subtitle: 'Small lessons. Real progress.',
        child: _loading && _lessons.isEmpty
            ? const _LessonsLoading()
            : _error != null && _lessons.isEmpty
                ? _LessonsError(message: _error!, onRetry: _load)
                : _lessons.isEmpty
                    ? _EmptyLessons(onRetry: _load)
                    : Column(
                        children: _lessons
                            .map((lesson) => Padding(
                                  padding: const EdgeInsets.only(bottom: 12),
                                  child: _LessonCard(lesson: lesson),
                                ))
                            .toList(),
                      ),
      ),
    );
  }
}

class _LessonCard extends StatelessWidget {
  const _LessonCard({required this.lesson});
  final LessonSummary lesson;

  Color _color() {
    switch (lesson.category) {
      case 'hiragana':
        return KanoraColors.softPeach;
      case 'katakana':
        return KanoraColors.softBlue;
      case 'numbers':
        return KanoraColors.softGreen;
      case 'days':
        return KanoraColors.softLavender;
      case 'colors':
        return KanoraColors.softPeach;
      default:
        return KanoraColors.softBlue;
    }
  }

  String _symbol() {
    switch (lesson.category) {
      case 'hiragana':
        return 'あ';
      case 'katakana':
        return 'カ';
      case 'numbers':
        return '数';
      case 'days':
        return '日';
      case 'colors':
        return '色';
      default:
        return '言';
    }
  }

  @override
  Widget build(BuildContext context) {
    final progress = (lesson.progressPercent / 100).clamp(0.0, 1.0);
    return KanoraCard(
      onTap: () => context.push('/lessons/${lesson.id}'),
      child: Column(
        children: [
          Row(children: [
            Container(
              width: 54,
              height: 54,
              decoration: BoxDecoration(
                  color: _color(), borderRadius: BorderRadius.circular(17)),
              child: Center(
                  child: Text(_symbol(),
                      style: const TextStyle(
                          fontSize: 25, fontWeight: FontWeight.w800))),
            ),
            const SizedBox(width: 14),
            Expanded(
                child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                  Row(children: [
                    Expanded(
                        child: Text(lesson.title,
                            style: const TextStyle(
                                fontSize: 16, fontWeight: FontWeight.w800))),
                    if (lesson.completed)
                      const Icon(Icons.check_circle,
                          color: KanoraColors.green, size: 21),
                  ]),
                  const SizedBox(height: 4),
                  Text(lesson.description,
                      maxLines: 2, overflow: TextOverflow.ellipsis),
                ])),
            const SizedBox(width: 6),
            const Icon(Icons.chevron_right_rounded),
          ]),
          if (lesson.progressPercent > 0) ...[
            const SizedBox(height: 13),
            Row(children: [
              Expanded(
                  child: ClipRRect(
                      borderRadius: BorderRadius.circular(8),
                      child: LinearProgressIndicator(
                          value: progress, minHeight: 7))),
              const SizedBox(width: 10),
              Text('${lesson.progressPercent.round()}%',
                  style: const TextStyle(
                      fontSize: 12, fontWeight: FontWeight.w800)),
            ]),
          ],
        ],
      ),
    );
  }
}

class _LessonsLoading extends StatelessWidget {
  const _LessonsLoading();
  @override
  Widget build(BuildContext context) => Column(
      children: List.generate(
          6,
          (_) => Padding(
                padding: const EdgeInsets.only(bottom: 12),
                child: KanoraCard(
                  child: SizedBox(
                      height: 70,
                      child:
                          Center(child: LinearProgressIndicator(minHeight: 5))),
                ),
              )));
}

class _LessonsError extends StatelessWidget {
  const _LessonsError({required this.message, required this.onRetry});
  final String message;
  final VoidCallback onRetry;
  @override
  Widget build(BuildContext context) => KanoraCard(
          child: Column(children: [
        const Icon(Icons.cloud_off_rounded, size: 42),
        const SizedBox(height: 12),
        Text(message, textAlign: TextAlign.center),
        const SizedBox(height: 12),
        TextButton(onPressed: onRetry, child: const Text('Try again')),
      ]));
}

class _EmptyLessons extends StatelessWidget {
  const _EmptyLessons({required this.onRetry});
  final VoidCallback onRetry;
  @override
  Widget build(BuildContext context) => KanoraCard(
          child: Column(children: [
        const Text('🌸', style: TextStyle(fontSize: 42)),
        const SizedBox(height: 10),
        const Text('No published lessons yet',
            style: TextStyle(fontSize: 17, fontWeight: FontWeight.w800)),
        const SizedBox(height: 6),
        const Text('Seed the KANORA backend content, then refresh this page.',
            textAlign: TextAlign.center),
        TextButton(onPressed: onRetry, child: const Text('Refresh')),
      ]));
}
