import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:dio/dio.dart';

import '../../../core/theme/kanora_colors.dart';
import '../../../core/widgets/kanora_card.dart';
import '../../../core/widgets/kanora_page.dart';
import '../../auth/state/auth_controller.dart';
import '../../home/data/dashboard_api.dart';
import '../../home/models/dashboard_models.dart';
import '../data/daily_store.dart';

class DailyPage extends StatefulWidget {
  const DailyPage({required this.auth, super.key});
  final AuthController auth;

  @override
  State<DailyPage> createState() => _DailyPageState();
}

class _DailyPageState extends State<DailyPage> {
  final _store = DailyStore();
  final _dashboardApi = DashboardApi();
  DashboardData? _dashboard;
  Set<String> _completed = {};
  int _minutes = 15;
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
      final results = await Future.wait([
        _store.getMinutes(),
        _store.getCompleted(),
        _dashboardApi.fetchDashboard()
      ]);
      if (!mounted) return;
      setState(() {
        _minutes = results[0] as int;
        _completed = results[1] as Set<String>;
        _dashboard = results[2] as DashboardData;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() => _error = _friendlyError(e));
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  String _friendlyError(Object error) {
    if (error is DioException &&
        error.type == DioExceptionType.connectionError) {
      return 'Connect the KANORA backend to personalize today\'s plan.';
    }
    return 'Today\'s plan could not be loaded. Try again.';
  }

  List<_DailyTaskData> _tasks() {
    final lessons = _dashboard?.lessons ?? const <DashboardLesson>[];
    final unfinished = lessons.where((l) => !l.completed).toList();
    final DashboardLesson? next = unfinished.isEmpty ? null : unfinished.first;
    final weakest = _weakestCategory(lessons);
    return [
      _DailyTaskData(
          'lesson',
          'Learn one lesson',
          next == null ? 'Review a favorite N5 lesson' : next.title,
          Icons.menu_book_rounded,
          next == null ? '/lessons' : '/lessons/${next.id}'),
      _DailyTaskData(
          'practice',
          'Practice for a few minutes',
          'Strengthen $weakest with active recall',
          Icons.bolt_rounded,
          '/practice'),
      _DailyTaskData(
          'review',
          'Review with Sakura',
          'Ask one Japanese question or try flashcards',
          Icons.auto_awesome_rounded,
          '/sensei'),
    ];
  }

  String _weakestCategory(List<DashboardLesson> lessons) {
    final unfinished = lessons.where((l) => !l.completed).toList();
    if (unfinished.isNotEmpty) return unfinished.first.category;
    return lessons.isEmpty ? 'vocabulary' : lessons.first.category;
  }

  Future<void> _toggle(String id) async {
    await _store.toggleTask(id);
    final completed = await _store.getCompleted();
    if (mounted) setState(() => _completed = completed);
  }

  Future<void> _setMinutes(int value) async {
    await _store.setMinutes(value);
    if (mounted) setState(() => _minutes = value);
  }

  @override
  Widget build(BuildContext context) {
    final tasks = _tasks();
    final done = tasks.where((task) => _completed.contains(task.id)).length;
    final progress = tasks.isEmpty ? 0.0 : done / tasks.length;
    return RefreshIndicator(
      onRefresh: _load,
      color: KanoraColors.rose,
      child: KanoraPage(
        title: 'Today\'s Sakura Plan 🌸',
        subtitle: 'A small, focused routine for your Japanese journey.',
        child: _loading && _dashboard == null
            ? const Center(
                child: Padding(
                    padding: EdgeInsets.all(40),
                    child: CircularProgressIndicator()))
            : Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                KanoraCard(
                  padding: const EdgeInsets.all(20),
                  child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(children: [
                          Container(
                              width: 52,
                              height: 52,
                              decoration: BoxDecoration(
                                  color: KanoraColors.softPeach,
                                  borderRadius: BorderRadius.circular(17)),
                              child: const Center(
                                  child: Text('今日',
                                      style: TextStyle(
                                          fontWeight: FontWeight.w900,
                                          fontSize: 18)))),
                          const SizedBox(width: 14),
                          const Expanded(
                              child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                Text('Daily goal',
                                    style: TextStyle(
                                        fontSize: 12,
                                        fontWeight: FontWeight.w700,
                                        color: KanoraColors.rose)),
                                SizedBox(height: 3),
                                Text('Keep the habit gentle and consistent.',
                                    style: TextStyle(
                                        fontSize: 16,
                                        fontWeight: FontWeight.w800))
                              ])),
                        ]),
                        const SizedBox(height: 18),
                        Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Text('$_minutes minutes',
                                  style: const TextStyle(
                                      fontSize: 15,
                                      fontWeight: FontWeight.w800)),
                              DropdownButton<int>(
                                  value: _minutes,
                                  underline: const SizedBox(),
                                  items: [10, 15, 20, 30]
                                      .map((v) => DropdownMenuItem(
                                          value: v, child: Text('$v min')))
                                      .toList(),
                                  onChanged: (v) {
                                    if (v != null) _setMinutes(v);
                                  }),
                            ]),
                        const SizedBox(height: 8),
                        ClipRRect(
                            borderRadius: BorderRadius.circular(8),
                            child: LinearProgressIndicator(
                                value: progress, minHeight: 9)),
                        const SizedBox(height: 8),
                        Text('$done of ${tasks.length} activities completed'),
                      ]),
                ),
                const SizedBox(height: 18),
                const Text('Your personalized plan',
                    style:
                        TextStyle(fontSize: 18, fontWeight: FontWeight.w900)),
                const SizedBox(height: 10),
                ...tasks.map((task) => Padding(
                    padding: const EdgeInsets.only(bottom: 10),
                    child: _TaskCard(
                        task: task,
                        completed: _completed.contains(task.id),
                        onToggle: () => _toggle(task.id),
                        onOpen: () => context.push(task.route)))),
                if (_error != null)
                  Padding(
                      padding: const EdgeInsets.only(top: 4),
                      child: Text(_error!,
                          style: const TextStyle(color: KanoraColors.rose))),
                const SizedBox(height: 8),
                if (progress == 1)
                  KanoraCard(
                      child: Row(children: [
                    const Text('🌸', style: TextStyle(fontSize: 27)),
                    const SizedBox(width: 12),
                    const Expanded(
                        child: Text(
                            'Daily plan complete! Come back tomorrow for a fresh routine.',
                            style: TextStyle(fontWeight: FontWeight.w700)))
                  ])),
              ]),
      ),
    );
  }
}

class _DailyTaskData {
  const _DailyTaskData(
      this.id, this.title, this.subtitle, this.icon, this.route);
  final String id, title, subtitle, route;
  final IconData icon;
}

class _TaskCard extends StatelessWidget {
  const _TaskCard(
      {required this.task,
      required this.completed,
      required this.onToggle,
      required this.onOpen});
  final _DailyTaskData task;
  final bool completed;
  final VoidCallback onToggle;
  final VoidCallback onOpen;

  @override
  Widget build(BuildContext context) => KanoraCard(
        padding: const EdgeInsets.all(15),
        child: Row(children: [
          Container(
              width: 46,
              height: 46,
              decoration: BoxDecoration(
                  color: completed
                      ? KanoraColors.softGreen
                      : KanoraColors.softLavender,
                  borderRadius: BorderRadius.circular(14)),
              child: Icon(completed ? Icons.check_rounded : task.icon)),
          const SizedBox(width: 12),
          Expanded(
              child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                Text(task.title,
                    style: TextStyle(
                        fontWeight: FontWeight.w800,
                        decoration:
                            completed ? TextDecoration.lineThrough : null)),
                const SizedBox(height: 3),
                Text(task.subtitle)
              ])),
          IconButton(
              onPressed: onOpen,
              icon: const Icon(Icons.arrow_forward_ios_rounded, size: 17)),
          Checkbox(
              value: completed,
              onChanged: (_) => onToggle(),
              activeColor: KanoraColors.rose),
        ]),
      );
}
