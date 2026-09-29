import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../core/theme/kanora_colors.dart';
import '../../../core/widgets/kanora_card.dart';
import '../../../core/widgets/kanora_page.dart';
import '../data/lessons_api.dart';
import '../models/lesson_models.dart';

class LessonDetailPage extends StatefulWidget {
  const LessonDetailPage({required this.lessonId, super.key});
  final String lessonId;

  @override
  State<LessonDetailPage> createState() => _LessonDetailPageState();
}

class _LessonDetailPageState extends State<LessonDetailPage> {
  final LessonsApi _api = LessonsApi();
  LessonDetailData? _data;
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
      final data = await _api.fetchLesson(widget.lessonId);
      if (!mounted) return;
      setState(() => _data = data);
    } catch (error) {
      if (!mounted) return;
      setState(() => _error = _friendlyError(error));
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  String _friendlyError(Object error) {
    if (error is DioException) {
      final body = error.response?.data;
      if (body is Map && body['message'] is String)
        return body['message'] as String;
      if (error.type == DioExceptionType.connectionError)
        return 'Could not reach KANORA. Check that the backend is running.';
    }
    return 'We could not open this lesson right now.';
  }

  @override
  Widget build(BuildContext context) {
    if (_loading && _data == null) {
      return const Scaffold(
          body: SafeArea(child: Center(child: CircularProgressIndicator())));
    }
    if (_data == null) {
      return Scaffold(
          body: SafeArea(
              child: Center(
                  child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(mainAxisSize: MainAxisSize.min, children: [
          const Text('🌸', style: TextStyle(fontSize: 42)),
          const SizedBox(height: 12),
          Text(_error ?? 'Something went wrong', textAlign: TextAlign.center),
          const SizedBox(height: 12),
          FilledButton(onPressed: _load, child: const Text('Try again')),
        ]),
      ))));
    }

    final data = _data!;
    final progress = (data.progress.progressPercent / 100).clamp(0.0, 1.0);

    return Scaffold(
      appBar: AppBar(title: Text(data.lesson.title)),
      body: RefreshIndicator(
        onRefresh: _load,
        color: KanoraColors.rose,
        child: KanoraPage(
          title: data.lesson.title,
          subtitle: data.lesson.description,
          child:
              Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            _ProgressCard(data: data, progress: progress),
            const SizedBox(height: 20),
            const Text('Learn',
                style: TextStyle(fontSize: 19, fontWeight: FontWeight.w800)),
            const SizedBox(height: 10),
            if (data.content.isEmpty)
              const KanoraCard(
                  child:
                      Text('Content for this lesson has not been added yet.'))
            else
              ...data.content.map((item) => Padding(
                    padding: const EdgeInsets.only(bottom: 12),
                    child: _ContentCard(item: item),
                  )),
            const SizedBox(height: 10),
            const Text('Practice',
                style: TextStyle(fontSize: 19, fontWeight: FontWeight.w800)),
            const SizedBox(height: 10),
            _ExercisePreview(
                exercises: data.exercises, lessonId: data.lesson.id),
          ]),
        ),
      ),
    );
  }
}

class _ProgressCard extends StatelessWidget {
  const _ProgressCard({required this.data, required this.progress});
  final LessonDetailData data;
  final double progress;
  @override
  Widget build(BuildContext context) {
    return KanoraCard(
      padding: const EdgeInsets.all(20),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Row(children: [
          Expanded(
              child: Text(
                  data.lesson.completed
                      ? 'Lesson completed 🎉'
                      : 'Your progress',
                  style: const TextStyle(
                      fontSize: 17, fontWeight: FontWeight.w800))),
          Text('${data.progress.progressPercent.round()}%',
              style: const TextStyle(
                  fontWeight: FontWeight.w800, color: KanoraColors.rose)),
        ]),
        const SizedBox(height: 12),
        ClipRRect(
            borderRadius: BorderRadius.circular(10),
            child: LinearProgressIndicator(value: progress, minHeight: 9)),
        const SizedBox(height: 9),
        Text(data.progress.totalQuestions > 0
            ? '${data.progress.correctAnswers}/${data.progress.totalQuestions} practice questions correct'
            : 'Learn the material first, then practice it.'),
      ]),
    );
  }
}

class _ContentCard extends StatelessWidget {
  const _ContentCard({required this.item});
  final LessonContentItem item;

  @override
  Widget build(BuildContext context) {
    return KanoraCard(
      padding: const EdgeInsets.all(18),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Expanded(
              child: Text(item.japaneseText,
                  style: const TextStyle(
                      fontSize: 30, fontWeight: FontWeight.w800))),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 5),
            decoration: BoxDecoration(
                color: KanoraColors.softPeach,
                borderRadius: BorderRadius.circular(14)),
            child: Text(item.contentType,
                style:
                    const TextStyle(fontSize: 11, fontWeight: FontWeight.w800)),
          ),
        ]),
        if (item.hiragana.isNotEmpty) ...[
          const SizedBox(height: 3),
          Text(item.hiragana,
              style:
                  const TextStyle(fontSize: 16, color: KanoraColors.mutedInk)),
        ],
        if (item.romaji.isNotEmpty) ...[
          const SizedBox(height: 3),
          Text(item.romaji,
              style: const TextStyle(
                  fontSize: 14,
                  fontStyle: FontStyle.italic,
                  color: KanoraColors.rose)),
        ],
        const SizedBox(height: 9),
        Text(item.englishMeaning,
            style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700)),
        if (item.exampleSentence.isNotEmpty) ...[
          const SizedBox(height: 14),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(13),
            decoration: BoxDecoration(
                color: KanoraColors.softLavender,
                borderRadius: BorderRadius.circular(14)),
            child:
                Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(item.exampleSentence,
                  style: const TextStyle(
                      fontSize: 16, fontWeight: FontWeight.w700)),
              if (item.exampleTranslation.isNotEmpty) ...[
                const SizedBox(height: 4),
                Text(item.exampleTranslation,
                    style: const TextStyle(color: KanoraColors.mutedInk)),
              ],
            ]),
          ),
        ],
      ]),
    );
  }
}

class _ExercisePreview extends StatelessWidget {
  const _ExercisePreview({required this.exercises, required this.lessonId});
  final List<LessonExercisePreview> exercises;
  final String lessonId;
  @override
  Widget build(BuildContext context) {
    if (exercises.isEmpty) {
      return const KanoraCard(
          child: Text(
              'Practice questions will appear here when this lesson has exercises.'));
    }
    return KanoraCard(
      padding: const EdgeInsets.all(18),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Row(children: [
          Container(
              width: 48,
              height: 48,
              decoration: BoxDecoration(
                  color: KanoraColors.softGreen,
                  borderRadius: BorderRadius.circular(15)),
              child: const Icon(Icons.bolt_rounded)),
          const SizedBox(width: 12),
          Expanded(
              child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                Text('${exercises.length} practice questions',
                    style: const TextStyle(
                        fontSize: 16, fontWeight: FontWeight.w800)),
                const SizedBox(height: 3),
                Text('MCQ and fill-in-the-blank questions are ready.'),
              ])),
        ]),
        const SizedBox(height: 14),
        ...exercises.take(3).map((exercise) => Padding(
              padding: const EdgeInsets.only(bottom: 7),
              child: Row(children: [
                const Icon(Icons.check_circle_outline, size: 18),
                const SizedBox(width: 8),
                Expanded(
                    child: Text(exercise.question,
                        maxLines: 1, overflow: TextOverflow.ellipsis)),
              ]),
            )),
        const SizedBox(height: 8),
        Row(
          children: [
            Expanded(
              child: FilledButton.icon(
                onPressed: () => context.push('/practice?lessonId=$lessonId'),
                icon: const Icon(Icons.play_arrow_rounded),
                label: const Text('Practice'),
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: OutlinedButton.icon(
                onPressed: () => context.push('/flashcards?lessonId=$lessonId'),
                icon: const Icon(Icons.style_outlined),
                label: const Text('Flashcards'),
              ),
            ),
          ],
        ),
      ]),
    );
  }
}
