import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../core/theme/kanora_colors.dart';
import '../../../core/widgets/kanora_card.dart';
import '../../../core/widgets/kanora_page.dart';
import '../../auth/models/auth_user.dart';
import '../../auth/state/auth_controller.dart';
import '../data/dashboard_api.dart';
import '../models/dashboard_models.dart';

class HomePage extends StatefulWidget {
  const HomePage({required this.auth, super.key});
  final AuthController auth;

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  late final DashboardApi _api;
  DashboardData? _data;
  bool _loading = true;
  String? _error;

  @override
  void initState() {
    super.initState();
    _api = DashboardApi();
    _load();
  }

  Future<void> _load() async {
    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      final data = await _api.fetchDashboard();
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
      if (error.type == DioExceptionType.connectionTimeout ||
          error.type == DioExceptionType.receiveTimeout) {
        return 'KANORA took too long to respond. Pull to refresh and try again.';
      }
    }
    return 'We could not load your dashboard right now.';
  }

  @override
  Widget build(BuildContext context) {
    final user = widget.auth.user;
    final name = _firstName(user?.name);

    return RefreshIndicator(
      onRefresh: _load,
      color: KanoraColors.rose,
      child: KanoraPage(
        title: 'こんにちは, $name 👋',
        subtitle: 'A little Japanese every day goes a long way.',
        child: _loading && _data == null
            ? const _DashboardLoading()
            : _error != null && _data == null
                ? _DashboardError(message: _error!, onRetry: _load)
                : _DashboardContent(data: _data!, user: user, onRefresh: _load),
      ),
    );
  }

  String _firstName(String? value) {
    final clean = (value ?? '').trim();
    if (clean.isEmpty) return 'Learner';
    return clean.split(RegExp(r'\s+')).first;
  }
}

class _DashboardContent extends StatelessWidget {
  const _DashboardContent(
      {required this.data, required this.user, required this.onRefresh});

  final DashboardData data;
  final AuthUser? user;
  final Future<void> Function() onRefresh;

  @override
  Widget build(BuildContext context) {
    final next = data.nextLesson;
    final completion = (data.summary.completionPercent / 100).clamp(0.0, 1.0);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _WelcomeCard(user: user, stats: data.stats),
        const SizedBox(height: 12),
        _DailyPlanCard(streak: data.stats.streakCount),
        const SizedBox(height: 18),
        Row(
          children: [
            Expanded(
                child: _StatCard(
                    value: '${data.stats.xp}',
                    label: 'XP',
                    icon: Icons.auto_awesome,
                    color: KanoraColors.softLavender)),
            const SizedBox(width: 12),
            Expanded(
                child: _StatCard(
                    value: '${data.stats.streakCount}',
                    label: 'Day streak',
                    icon: Icons.local_fire_department,
                    color: KanoraColors.softPeach)),
          ],
        ),
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(
                child: _StatCard(
                    value: '${data.stats.accuracy.round()}%',
                    label: 'Accuracy',
                    icon: Icons.track_changes,
                    color: KanoraColors.softGreen)),
            const SizedBox(width: 12),
            Expanded(
                child: _StatCard(
                    value: '${data.stats.completedLessons}',
                    label: 'Lessons done',
                    icon: Icons.check_circle_outline,
                    color: KanoraColors.softBlue)),
          ],
        ),
        const SizedBox(height: 18),
        KanoraCard(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  const Expanded(
                      child: Text('Your journey',
                          style: TextStyle(
                              fontSize: 17, fontWeight: FontWeight.w800))),
                  Text(
                      '${data.summary.completedLessons}/${data.summary.totalLessons}',
                      style: const TextStyle(
                          fontWeight: FontWeight.w800,
                          color: KanoraColors.rose)),
                ],
              ),
              const SizedBox(height: 12),
              ClipRRect(
                borderRadius: BorderRadius.circular(10),
                child: LinearProgressIndicator(value: completion, minHeight: 9),
              ),
              const SizedBox(height: 9),
              Text(
                  '${data.summary.completionPercent.round()}% of your published lessons completed'),
            ],
          ),
        ),
        const SizedBox(height: 18),
        if (next != null) _ContinueCard(lesson: next),
        if (next == null) _EmptyLessonsCard(onRefresh: onRefresh),
        const SizedBox(height: 18),
        Row(
          children: [
            const Expanded(
                child: Text('Your N5 path',
                    style:
                        TextStyle(fontSize: 17, fontWeight: FontWeight.w800))),
            TextButton(
                onPressed: () => context.go('/lessons'),
                child: const Text('See all')),
          ],
        ),
        const SizedBox(height: 6),
        ...data.lessons.take(4).map((lesson) => Padding(
              padding: const EdgeInsets.only(bottom: 10),
              child: _LessonRow(lesson: lesson),
            )),
        if (data.lessons.isEmpty) _EmptyLessonsCard(onRefresh: onRefresh),
      ],
    );
  }
}

class _DailyPlanCard extends StatelessWidget {
  const _DailyPlanCard({required this.streak});
  final int streak;

  @override
  Widget build(BuildContext context) {
    return KanoraCard(
      padding: EdgeInsets.zero,
      onTap: () => context.push('/daily'),
      child: Padding(
        padding: const EdgeInsets.all(17),
        child: Row(children: [
          Container(
              width: 48,
              height: 48,
              decoration: BoxDecoration(
                  color: KanoraColors.softPeach,
                  borderRadius: BorderRadius.circular(15)),
              child: const Center(
                  child: Text('🌸', style: TextStyle(fontSize: 24)))),
          const SizedBox(width: 12),
          Expanded(
              child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                const Text("Today's Sakura Plan",
                    style:
                        TextStyle(fontWeight: FontWeight.w900, fontSize: 16)),
                const Text('A personalized mini-routine for today'),
              ])),
          Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
            const Icon(Icons.arrow_forward_ios_rounded, size: 16),
            const SizedBox(height: 5),
            Text('🔥 $streak',
                style: const TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                    color: KanoraColors.rose)),
          ]),
        ]),
      ),
    );
  }
}

class _WelcomeCard extends StatelessWidget {
  const _WelcomeCard({required this.user, required this.stats});
  final AuthUser? user;
  final DashboardStats stats;

  @override
  Widget build(BuildContext context) {
    return KanoraCard(
      padding: const EdgeInsets.all(20),
      child: Row(
        children: [
          Container(
            width: 60,
            height: 60,
            decoration: BoxDecoration(
                color: KanoraColors.softPeach,
                borderRadius: BorderRadius.circular(19)),
            child: const Center(
                child: Text('桜',
                    style:
                        TextStyle(fontSize: 28, fontWeight: FontWeight.w700))),
          ),
          const SizedBox(width: 15),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('JLPT ${user?.currentLevel ?? 'N5'}',
                    style: const TextStyle(
                        fontSize: 13,
                        fontWeight: FontWeight.w800,
                        color: KanoraColors.rose)),
                const SizedBox(height: 4),
                const Text('Keep your Japanese journey moving.',
                    style:
                        TextStyle(fontSize: 16, fontWeight: FontWeight.w800)),
                const SizedBox(height: 4),
                Text(stats.streakCount > 0
                    ? 'Your streak is alive. Keep going!'
                    : 'Start a short lesson today.'),
              ],
            ),
          ),
          const Icon(Icons.local_fire_department_outlined,
              color: KanoraColors.rose, size: 28),
        ],
      ),
    );
  }
}

class _ContinueCard extends StatelessWidget {
  const _ContinueCard({required this.lesson});
  final DashboardLesson lesson;

  @override
  Widget build(BuildContext context) {
    return KanoraCard(
      padding: EdgeInsets.zero,
      onTap: () => context.push('/lessons/${lesson.id}'),
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                const Expanded(
                    child: Text('Continue learning',
                        style: TextStyle(
                            fontSize: 17, fontWeight: FontWeight.w800))),
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                  decoration: BoxDecoration(
                      color: KanoraColors.softGreen,
                      borderRadius: BorderRadius.circular(20)),
                  child: Text(lesson.level,
                      style: const TextStyle(
                          fontWeight: FontWeight.w800, fontSize: 12)),
                ),
              ],
            ),
            const SizedBox(height: 15),
            Row(
              children: [
                Container(
                  width: 52,
                  height: 52,
                  decoration: BoxDecoration(
                      color: KanoraColors.softLavender,
                      borderRadius: BorderRadius.circular(16)),
                  child: const Icon(Icons.menu_book_outlined),
                ),
                const SizedBox(width: 13),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(lesson.title,
                          style: const TextStyle(
                              fontWeight: FontWeight.w800, fontSize: 16)),
                      const SizedBox(height: 3),
                      Text(lesson.category),
                    ],
                  ),
                ),
                const Icon(Icons.arrow_forward_ios_rounded, size: 17),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _LessonRow extends StatelessWidget {
  const _LessonRow({required this.lesson});
  final DashboardLesson lesson;

  @override
  Widget build(BuildContext context) {
    return KanoraCard(
      padding: const EdgeInsets.all(14),
      onTap: () => context.push('/lessons/${lesson.id}'),
      child: Row(
        children: [
          Container(
            width: 44,
            height: 44,
            decoration: BoxDecoration(
              color: lesson.completed
                  ? KanoraColors.softGreen
                  : KanoraColors.softBlue,
              borderRadius: BorderRadius.circular(14),
            ),
            child: Icon(
                lesson.completed
                    ? Icons.check_rounded
                    : Icons.menu_book_outlined,
                size: 21),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(lesson.title,
                    style: const TextStyle(fontWeight: FontWeight.w800)),
                const SizedBox(height: 3),
                Text('${lesson.category} • ${lesson.level}'),
              ],
            ),
          ),
          lesson.completed
              ? const Icon(Icons.check_circle, color: KanoraColors.green)
              : const Icon(Icons.chevron_right_rounded),
        ],
      ),
    );
  }
}

class _StatCard extends StatelessWidget {
  const _StatCard(
      {required this.value,
      required this.label,
      required this.icon,
      required this.color});
  final String value;
  final String label;
  final IconData icon;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return KanoraCard(
      padding: const EdgeInsets.all(16),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Container(
            padding: const EdgeInsets.all(9),
            decoration: BoxDecoration(
                color: color, borderRadius: BorderRadius.circular(12)),
            child: Icon(icon, size: 19)),
        const SizedBox(height: 12),
        Text(value, style: Theme.of(context).textTheme.titleLarge),
        const SizedBox(height: 2),
        Text(label),
      ]),
    );
  }
}

class _DashboardLoading extends StatelessWidget {
  const _DashboardLoading();

  @override
  Widget build(BuildContext context) {
    return Column(
      children: List.generate(
          5,
          (index) => Padding(
                padding: const EdgeInsets.only(bottom: 14),
                child: Container(
                  height: index == 0 ? 110 : 90,
                  decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(22)),
                ),
              )),
    );
  }
}

class _DashboardError extends StatelessWidget {
  const _DashboardError({required this.message, required this.onRetry});
  final String message;
  final Future<void> Function() onRetry;

  @override
  Widget build(BuildContext context) {
    return KanoraCard(
      child: Column(
        children: [
          const Icon(Icons.cloud_off_outlined,
              size: 42, color: KanoraColors.rose),
          const SizedBox(height: 12),
          const Text('Dashboard unavailable',
              style: TextStyle(fontSize: 17, fontWeight: FontWeight.w800)),
          const SizedBox(height: 7),
          Text(message, textAlign: TextAlign.center),
          const SizedBox(height: 15),
          ElevatedButton(onPressed: onRetry, child: const Text('Try again')),
        ],
      ),
    );
  }
}

class _EmptyLessonsCard extends StatelessWidget {
  const _EmptyLessonsCard({required this.onRefresh});
  final Future<void> Function() onRefresh;

  @override
  Widget build(BuildContext context) {
    return KanoraCard(
      child: Column(
        children: [
          const Icon(Icons.menu_book_outlined,
              size: 38, color: KanoraColors.rose),
          const SizedBox(height: 10),
          const Text('Your lessons are almost ready',
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.w800)),
          const SizedBox(height: 5),
          const Text('Make sure the backend seed data has been loaded.'),
          const SizedBox(height: 12),
          TextButton(
              onPressed: onRefresh, child: const Text('Refresh dashboard')),
        ],
      ),
    );
  }
}
