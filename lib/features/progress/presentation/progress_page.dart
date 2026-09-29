import 'package:flutter/material.dart';

import '../../../core/theme/kanora_colors.dart';
import '../../../core/widgets/kanora_card.dart';
import '../../../core/widgets/kanora_page.dart';
import '../data/progress_api.dart';
import '../models/progress_models.dart';

class ProgressPage extends StatefulWidget {
  const ProgressPage({super.key});

  @override
  State<ProgressPage> createState() => _ProgressPageState();
}

class _ProgressPageState extends State<ProgressPage> {
  final ProgressApi _api = ProgressApi();
  late Future<ProgressData> _future;

  @override
  void initState() {
    super.initState();
    _future = _api.fetchProgress();
  }

  Future<void> _refresh() async {
    setState(() => _future = _api.fetchProgress());
    await _future;
  }

  @override
  Widget build(BuildContext context) {
    return KanoraPage(
      title: 'Your progress',
      subtitle: 'See how your Japanese is growing.',
      child: FutureBuilder<ProgressData>(
        future: _future,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Padding(
              padding: EdgeInsets.only(top: 60),
              child: Center(child: CircularProgressIndicator()),
            );
          }

          if (snapshot.hasError || !snapshot.hasData) {
            return _ErrorState(onRetry: _refresh);
          }

          final data = snapshot.data!;
          return RefreshIndicator(
            onRefresh: _refresh,
            child: ListView(
              physics: const AlwaysScrollableScrollPhysics(),
              padding: const EdgeInsets.only(bottom: 28),
              children: [
                _OverviewCard(data: data),
                const SizedBox(height: 14),
                _Metrics(data: data),
                const SizedBox(height: 14),
                _CategorySection(data: data),
                const SizedBox(height: 14),
                _LessonProgressSection(data: data),
              ],
            ),
          );
        },
      ),
    );
  }
}

class _OverviewCard extends StatelessWidget {
  const _OverviewCard({required this.data});
  final ProgressData data;

  @override
  Widget build(BuildContext context) {
    final percent = (data.summary.completionPercent / 100).clamp(0.0, 1.0);
    return KanoraCard(
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Row(children: [
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: KanoraColors.peach.withValues(alpha: .28),
              borderRadius: BorderRadius.circular(16),
            ),
            child: const Icon(Icons.insights_rounded, color: KanoraColors.rose),
          ),
          const SizedBox(width: 12),
          Expanded(
            child:
                Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('N5 learning journey',
                  style: Theme.of(context).textTheme.titleMedium),
              const SizedBox(height: 3),
              Text(
                  '${data.summary.completedLessons} of ${data.summary.totalLessons} lessons completed'),
            ]),
          ),
          Text('${data.summary.completionPercent.round()}%',
              style: Theme.of(context).textTheme.titleLarge),
        ]),
        const SizedBox(height: 18),
        ClipRRect(
          borderRadius: BorderRadius.circular(10),
          child: LinearProgressIndicator(value: percent, minHeight: 10),
        ),
        const SizedBox(height: 10),
        Text('${data.summary.totalXpFromPractice} XP earned from practice'),
      ]),
    );
  }
}

class _Metrics extends StatelessWidget {
  const _Metrics({required this.data});
  final ProgressData data;

  @override
  Widget build(BuildContext context) {
    return GridView.count(
      crossAxisCount: 2,
      crossAxisSpacing: 12,
      mainAxisSpacing: 12,
      childAspectRatio: 1.75,
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      children: [
        _Metric(
            icon: Icons.star_rounded,
            value: '${data.stats.xp}',
            label: 'Total XP'),
        _Metric(
            icon: Icons.local_fire_department_rounded,
            value: '${data.stats.streakCount}',
            label: 'Day streak'),
        _Metric(
            icon: Icons.check_circle_rounded,
            value: '${data.stats.practiceCount}',
            label: 'Practice sessions'),
        _Metric(
            icon: Icons.track_changes_rounded,
            value: '${data.stats.accuracy.round()}%',
            label: 'Accuracy'),
      ],
    );
  }
}

class _Metric extends StatelessWidget {
  const _Metric({required this.icon, required this.value, required this.label});
  final IconData icon;
  final String value;
  final String label;

  @override
  Widget build(BuildContext context) {
    return KanoraCard(
      child: Row(children: [
        Icon(icon, size: 25, color: KanoraColors.rose),
        const SizedBox(width: 10),
        Expanded(
            child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
              Text(value, style: Theme.of(context).textTheme.titleLarge),
              Text(label, maxLines: 1, overflow: TextOverflow.ellipsis),
            ])),
      ]),
    );
  }
}

class _CategorySection extends StatelessWidget {
  const _CategorySection({required this.data});
  final ProgressData data;

  @override
  Widget build(BuildContext context) {
    final entries = data.categories.entries.toList();
    if (entries.isEmpty) return const SizedBox.shrink();

    return KanoraCard(
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text('Category progress',
            style: Theme.of(context).textTheme.titleMedium),
        const SizedBox(height: 14),
        ...entries.map((entry) {
          final value = (entry.value.averagePercent / 100).clamp(0.0, 1.0);
          return Padding(
            padding: const EdgeInsets.only(bottom: 14),
            child: Column(children: [
              Row(children: [
                Expanded(
                    child: Text(entry.key,
                        style: const TextStyle(fontWeight: FontWeight.w700))),
                Text('${entry.value.completed}/${entry.value.total}'),
              ]),
              const SizedBox(height: 7),
              ClipRRect(
                borderRadius: BorderRadius.circular(8),
                child: LinearProgressIndicator(value: value, minHeight: 7),
              ),
            ]),
          );
        }),
      ]),
    );
  }
}

class _LessonProgressSection extends StatelessWidget {
  const _LessonProgressSection({required this.data});
  final ProgressData data;

  @override
  Widget build(BuildContext context) {
    return KanoraCard(
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text('Lesson progress', style: Theme.of(context).textTheme.titleMedium),
        const SizedBox(height: 12),
        if (data.lessons.isEmpty)
          const Text(
              'No lessons found yet. Seed the N5 lesson content to start learning.')
        else
          ...data.lessons.map((lesson) => _LessonRow(lesson: lesson)),
      ]),
    );
  }
}

class _LessonRow extends StatelessWidget {
  const _LessonRow({required this.lesson});
  final ProgressLesson lesson;

  @override
  Widget build(BuildContext context) {
    final progress = (lesson.progressPercent / 100).clamp(0.0, 1.0);
    return Padding(
      padding: const EdgeInsets.only(bottom: 14),
      child: Row(children: [
        Icon(
          lesson.completed
              ? Icons.check_circle_rounded
              : Icons.radio_button_unchecked_rounded,
          size: 22,
          color: lesson.completed ? KanoraColors.green : KanoraColors.mutedInk,
        ),
        const SizedBox(width: 10),
        Expanded(
            child:
                Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(children: [
            Expanded(
                child: Text(lesson.title,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontWeight: FontWeight.w700))),
            const SizedBox(width: 8),
            Text('${lesson.progressPercent.round()}%'),
          ]),
          const SizedBox(height: 6),
          ClipRRect(
              borderRadius: BorderRadius.circular(7),
              child: LinearProgressIndicator(value: progress, minHeight: 6)),
        ])),
      ]),
    );
  }
}

class _ErrorState extends StatelessWidget {
  const _ErrorState({required this.onRetry});
  final Future<void> Function() onRetry;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.only(top: 55),
        child: Column(children: [
          const Icon(Icons.cloud_off_rounded, size: 48),
          const SizedBox(height: 12),
          const Text('Could not load your progress'),
          const SizedBox(height: 12),
          TextButton(onPressed: onRetry, child: const Text('Try again')),
        ]),
      ),
    );
  }
}
