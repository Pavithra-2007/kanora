import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../core/theme/kanora_colors.dart';
import '../../../core/widgets/kanora_card.dart';
import '../../../core/widgets/kanora_page.dart';
import '../../lessons/data/lessons_api.dart';
import '../../lessons/models/lesson_models.dart';
import '../data/practice_api.dart';
import '../models/practice_models.dart';

class PracticePage extends StatefulWidget {
  const PracticePage({super.key, this.lessonId});
  final String? lessonId;

  @override
  State<PracticePage> createState() => _PracticePageState();
}

class _PracticePageState extends State<PracticePage> {
  final PracticeApi _api = PracticeApi();
  final LessonsApi _lessonsApi = LessonsApi();
  PracticeSessionInfo? _session;
  List<PracticeExercise> _exercises = const [];
  String _lessonTitle = '';
  String? _selectedAnswer;
  AnswerResult? _answerResult;
  bool _loading = false;
  bool _submitting = false;
  bool _completed = false;
  CompletionResult? _completion;
  int _index = 0;
  String? _error;
  List<LessonSummary> _lessons = const [];

  @override
  void initState() {
    super.initState();
    if (widget.lessonId != null && widget.lessonId!.isNotEmpty) {
      _start(widget.lessonId!);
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
      final lessons = await _lessonsApi.fetchLessons();
      if (!mounted) return;
      setState(() => _lessons = lessons);
    } catch (error) {
      if (!mounted) return;
      setState(() => _error = _friendlyError(error));
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  Future<void> _start(String lessonId) async {
    setState(() {
      _loading = true;
      _error = null;
      _completed = false;
      _completion = null;
      _answerResult = null;
      _selectedAnswer = null;
    });
    try {
      final result = await _api.start(lessonId);
      if (!mounted) return;
      setState(() {
        _session = result.session;
        _exercises = result.exercises;
        _lessonTitle = result.lessonTitle;
        _index = 0;
      });
    } catch (error) {
      if (!mounted) return;
      setState(() => _error = _friendlyError(error));
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  Future<void> _submitAnswer(String answer) async {
    if (_session == null || _answerResult != null || _submitting) return;
    if (answer.trim().isEmpty) return;
    setState(() {
      _submitting = true;
      _selectedAnswer = answer;
      _error = null;
    });
    try {
      final result = await _api.answer(
          sessionId: _session!.id,
          exerciseId: _exercises[_index].id,
          selectedAnswer: answer);
      if (!mounted) return;
      setState(() => _answerResult = result);
    } catch (error) {
      if (!mounted) return;
      setState(() {
        _error = _friendlyError(error);
        _selectedAnswer = null;
      });
    } finally {
      if (mounted) setState(() => _submitting = false);
    }
  }

  Future<void> _next() async {
    if (_index < _exercises.length - 1) {
      setState(() {
        _index++;
        _selectedAnswer = null;
        _answerResult = null;
      });
      return;
    }
    await _finish();
  }

  Future<void> _finish() async {
    if (_session == null) return;
    setState(() {
      _submitting = true;
      _error = null;
    });
    try {
      final result = await _api.complete(_session!.id);
      if (!mounted) return;
      setState(() {
        _completion = result;
        _completed = true;
      });
    } catch (error) {
      if (!mounted) return;
      setState(() => _error = _friendlyError(error));
    } finally {
      if (mounted) setState(() => _submitting = false);
    }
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
    if (_loading && _session == null && _lessons.isEmpty) {
      return const Scaffold(
          body: SafeArea(child: Center(child: CircularProgressIndicator())));
    }
    if (_completed && _completion != null)
      return _CompletionView(
          result: _completion!,
          lessonTitle: _lessonTitle,
          onDone: () => context.go('/home'),
          onRetry:
              widget.lessonId == null ? null : () => _start(widget.lessonId!));
    if (_session == null)
      return _LessonPicker(
          lessons: _lessons,
          loading: _loading,
          error: _error,
          onRetry: _loadLessons,
          onSelect: _start);
    if (_exercises.isEmpty)
      return _EmptyPractice(onBack: () => context.go('/lessons'));

    final exercise = _exercises[_index];
    final progress = (_index + 1) / _exercises.length;

    return Scaffold(
      appBar:
          AppBar(title: Text(_lessonTitle.isEmpty ? 'Practice' : _lessonTitle)),
      body: SafeArea(
          child: Column(children: [
        Padding(
            padding: const EdgeInsets.fromLTRB(20, 12, 20, 4),
            child: Row(children: [
              Text('Question ${_index + 1}/${_exercises.length}',
                  style: const TextStyle(fontWeight: FontWeight.w800)),
              const Spacer(),
              Text(exercise.difficulty.toUpperCase(),
                  style: const TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.w800,
                      color: KanoraColors.rose)),
            ])),
        Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 8),
            child: ClipRRect(
                borderRadius: BorderRadius.circular(10),
                child: LinearProgressIndicator(value: progress, minHeight: 8))),
        Expanded(
            child: SingleChildScrollView(
                padding: const EdgeInsets.fromLTRB(20, 12, 20, 24),
                child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      if (_error != null) _ErrorBanner(message: _error!),
                      KanoraCard(
                          padding: const EdgeInsets.all(22),
                          child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                const Text('🌸',
                                    style: TextStyle(fontSize: 28)),
                                const SizedBox(height: 12),
                                Text(exercise.question,
                                    style: const TextStyle(
                                        fontSize: 22,
                                        fontWeight: FontWeight.w800,
                                        height: 1.35)),
                              ])),
                      const SizedBox(height: 18),
                      if (exercise.type == 'mcq')
                        ...exercise.options.map((option) => _OptionTile(
                            label: option,
                            selected: _selectedAnswer == option,
                            disabled: _answerResult != null || _submitting,
                            correct: _answerResult?.correctAnswer == option,
                            isCorrect: _answerResult?.isCorrect == true &&
                                _selectedAnswer == option,
                            onTap: () => _submitAnswer(option))),
                      if (exercise.type == 'fill_blank')
                        _FillBlankInput(
                            disabled: _answerResult != null || _submitting,
                            onSubmit: _submitAnswer),
                      if (_answerResult != null) ...[
                        const SizedBox(height: 16),
                        _FeedbackCard(result: _answerResult!),
                        const SizedBox(height: 16),
                        SizedBox(
                            width: double.infinity,
                            child: FilledButton.icon(
                                onPressed: _submitting ? null : _next,
                                icon: Icon(_index == _exercises.length - 1
                                    ? Icons.flag_rounded
                                    : Icons.arrow_forward_rounded),
                                label: Text(_index == _exercises.length - 1
                                    ? 'Complete practice'
                                    : 'Next question'))),
                      ],
                    ]))),
      ])),
    );
  }
}

class _LessonPicker extends StatelessWidget {
  const _LessonPicker({
    required this.lessons,
    required this.loading,
    required this.error,
    required this.onRetry,
    required this.onSelect,
  });

  final List<LessonSummary> lessons;
  final bool loading;
  final String? error;
  final VoidCallback onRetry;
  final Future<void> Function(String) onSelect;

  @override
  Widget build(BuildContext context) {
    return KanoraPage(
      title: 'Practice',
      subtitle: 'Test yourself or review vocabulary with flashcards.',
      child: loading
          ? const Center(child: CircularProgressIndicator())
          : Column(
              children: [
                if (error != null) _ErrorBanner(message: error!),
                KanoraCard(
                  padding: const EdgeInsets.all(18),
                  child: Row(
                    children: [
                      Container(
                          width: 46,
                          height: 46,
                          decoration: BoxDecoration(
                              color: KanoraColors.softLavender,
                              borderRadius: BorderRadius.circular(14)),
                          child: const Center(
                              child: Text('単語',
                                  style:
                                      TextStyle(fontWeight: FontWeight.w800)))),
                      const SizedBox(width: 12),
                      const Expanded(
                          child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                            Text('Vocabulary flashcards',
                                style: TextStyle(
                                    fontWeight: FontWeight.w800, fontSize: 16)),
                            SizedBox(height: 3),
                            Text('Review lesson words at your own pace.'),
                          ])),
                      IconButton(
                          onPressed: () => context.push('/flashcards'),
                          icon: const Icon(Icons.arrow_forward_rounded)),
                    ],
                  ),
                ),
                const SizedBox(height: 10),
                Row(children: [
                  Expanded(
                      child: _PracticeModeCard(
                          icon: Icons.grid_view_rounded,
                          title: 'Matching',
                          subtitle: 'Pair Japanese with English',
                          onTap: () => context.push('/matching'))),
                  const SizedBox(width: 10),
                  Expanded(
                      child: _PracticeModeCard(
                          icon: Icons.headphones_rounded,
                          title: 'Listening',
                          subtitle: 'Train your ears',
                          onTap: () => context.push('/listening'))),
                ]),
                const SizedBox(height: 10),
                _PracticeModeCard(
                    icon: Icons.edit_rounded,
                    title: 'Writing',
                    subtitle: 'Type Japanese from memory',
                    onTap: () => context.push('/writing')),
                const SizedBox(height: 18),
                if (lessons.isEmpty)
                  KanoraCard(
                    child: Column(
                      children: [
                        const Text('No lessons available yet.'),
                        TextButton(
                            onPressed: onRetry, child: const Text('Refresh')),
                      ],
                    ),
                  )
                else
                  ...lessons.map(
                    (lesson) => Padding(
                      padding: const EdgeInsets.only(bottom: 10),
                      child: KanoraCard(
                        onTap: () => onSelect(lesson.id),
                        child: Row(
                          children: [
                            Container(
                              width: 46,
                              height: 46,
                              decoration: BoxDecoration(
                                color: KanoraColors.softPeach,
                                borderRadius: BorderRadius.circular(14),
                              ),
                              child: const Center(
                                child: Text('あ',
                                    style: TextStyle(
                                        fontSize: 23,
                                        fontWeight: FontWeight.w800)),
                              ),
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
                                  Text(lesson.description,
                                      maxLines: 2,
                                      overflow: TextOverflow.ellipsis),
                                ],
                              ),
                            ),
                            const Icon(Icons.play_circle_outline_rounded),
                          ],
                        ),
                      ),
                    ),
                  ),
              ],
            ),
    );
  }
}

class _OptionTile extends StatelessWidget {
  const _OptionTile(
      {required this.label,
      required this.selected,
      required this.disabled,
      required this.correct,
      required this.isCorrect,
      required this.onTap});
  final String label;
  final bool selected;
  final bool disabled;
  final bool correct;
  final bool isCorrect;
  final VoidCallback onTap;
  @override
  Widget build(BuildContext context) {
    final wrong = selected && !isCorrect && disabled && !correct;
    Color? bg = selected ? KanoraColors.softPeach : null;
    if (correct && disabled) bg = KanoraColors.softGreen;
    if (wrong) bg = const Color(0xFFFFE4E4);
    return Padding(
      padding: const EdgeInsets.only(bottom: 10),
      child: InkWell(
        onTap: disabled ? null : onTap,
        borderRadius: BorderRadius.circular(16),
        child: Container(
          width: double.infinity,
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: bg ?? Colors.white,
            border: Border.all(
              color:
                  selected || correct ? KanoraColors.rose : KanoraColors.border,
              width: selected || correct ? 1.5 : 1,
            ),
            borderRadius: BorderRadius.circular(16),
          ),
          child: Row(
            children: [
              Expanded(
                  child: Text(label,
                      style: const TextStyle(
                          fontSize: 16, fontWeight: FontWeight.w700))),
              if (correct && disabled)
                const Icon(Icons.check_circle, color: KanoraColors.green)
              else if (wrong)
                const Icon(Icons.cancel, color: Colors.redAccent),
            ],
          ),
        ),
      ),
    );
  }
}

class _FillBlankInput extends StatefulWidget {
  const _FillBlankInput({required this.disabled, required this.onSubmit});
  final bool disabled;
  final ValueChanged<String> onSubmit;
  @override
  State<_FillBlankInput> createState() => _FillBlankInputState();
}

class _FillBlankInputState extends State<_FillBlankInput> {
  final c = TextEditingController();
  @override
  void dispose() {
    c.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Column(children: [
        TextField(
            controller: c,
            enabled: !widget.disabled,
            onChanged: (_) => setState(() {}),
            decoration: const InputDecoration(
                hintText: 'Type your answer',
                border: OutlineInputBorder(),
                filled: true)),
        const SizedBox(height: 10),
        SizedBox(
            width: double.infinity,
            child: FilledButton(
                onPressed: widget.disabled || c.text.trim().isEmpty
                    ? null
                    : () => widget.onSubmit(c.text.trim()),
                child: const Text('Check answer'))),
      ]);
}

class _FeedbackCard extends StatelessWidget {
  const _FeedbackCard({required this.result});
  final AnswerResult result;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(17),
      decoration: BoxDecoration(
        color:
            result.isCorrect ? KanoraColors.softGreen : const Color(0xFFFFE8E8),
        borderRadius: BorderRadius.circular(16),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(result.isCorrect ? Icons.check_circle : Icons.info,
                  color:
                      result.isCorrect ? KanoraColors.green : Colors.redAccent),
              const SizedBox(width: 8),
              Text(
                result.isCorrect
                    ? 'Correct! +${result.pointsEarned} XP'
                    : 'Not quite',
                style:
                    const TextStyle(fontWeight: FontWeight.w800, fontSize: 16),
              ),
            ],
          ),
          if (!result.isCorrect) ...[
            const SizedBox(height: 7),
            Text('Correct answer: ${result.correctAnswer}',
                style: const TextStyle(fontWeight: FontWeight.w700)),
          ],
          if (result.explanation.isNotEmpty) ...[
            const SizedBox(height: 8),
            Text(result.explanation),
          ],
        ],
      ),
    );
  }
}

class _CompletionView extends StatelessWidget {
  const _CompletionView(
      {required this.result,
      required this.lessonTitle,
      required this.onDone,
      required this.onRetry});
  final CompletionResult result;
  final String lessonTitle;
  final VoidCallback onDone;
  final VoidCallback? onRetry;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Center(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(24),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                const Text('🎉', style: TextStyle(fontSize: 64)),
                const SizedBox(height: 10),
                const Text('Practice complete!',
                    style:
                        TextStyle(fontSize: 28, fontWeight: FontWeight.w900)),
                const SizedBox(height: 6),
                Text(lessonTitle,
                    style: const TextStyle(color: KanoraColors.mutedInk)),
                const SizedBox(height: 22),
                KanoraCard(
                  child: Column(
                    children: [
                      _StatRow(
                          label: 'Score',
                          value:
                              '${result.correctAnswers}/${result.totalQuestions}'),
                      _StatRow(
                          label: 'Accuracy',
                          value: '${result.accuracy.round()}%'),
                      _StatRow(
                          label: 'XP earned', value: '+${result.xpEarned}'),
                      _StatRow(
                          label: 'Current streak',
                          value: '${result.streak} days'),
                    ],
                  ),
                ),
                const SizedBox(height: 18),
                SizedBox(
                    width: double.infinity,
                    child: FilledButton(
                        onPressed: onDone, child: const Text('Back to home'))),
                if (onRetry != null)
                  TextButton(
                      onPressed: onRetry, child: const Text('Practice again')),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _StatRow extends StatelessWidget {
  const _StatRow({required this.label, required this.value});
  final String label;
  final String value;
  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.symmetric(vertical: 8),
        child: Row(children: [
          Text(label),
          const Spacer(),
          Text(value, style: const TextStyle(fontWeight: FontWeight.w800))
        ]),
      );
}

class _PracticeModeCard extends StatelessWidget {
  const _PracticeModeCard(
      {required this.icon,
      required this.title,
      required this.subtitle,
      required this.onTap});
  final IconData icon;
  final String title;
  final String subtitle;
  final VoidCallback onTap;
  @override
  Widget build(BuildContext context) => KanoraCard(
      onTap: onTap,
      padding: const EdgeInsets.all(14),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Icon(icon, color: KanoraColors.rose),
        const SizedBox(height: 10),
        Text(title, style: const TextStyle(fontWeight: FontWeight.w800)),
        const SizedBox(height: 3),
        Text(subtitle,
            style: const TextStyle(fontSize: 12, color: KanoraColors.mutedInk))
      ]));
}

class _ErrorBanner extends StatelessWidget {
  const _ErrorBanner({required this.message});
  final String message;
  @override
  Widget build(BuildContext context) => Container(
        width: double.infinity,
        margin: const EdgeInsets.only(bottom: 14),
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
            color: const Color(0xFFFFE8E8),
            borderRadius: BorderRadius.circular(13)),
        child: Text(message),
      );
}

class _EmptyPractice extends StatelessWidget {
  const _EmptyPractice({required this.onBack});
  final VoidCallback onBack;
  @override
  Widget build(BuildContext context) => Scaffold(
        body: Center(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Text('No exercises yet'),
              TextButton(
                  onPressed: onBack, child: const Text('Back to lessons')),
            ],
          ),
        ),
      );
}
