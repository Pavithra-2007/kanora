import 'package:flutter/material.dart';
import '../../../core/theme/kanora_colors.dart';
import '../../../core/widgets/kanora_card.dart';
import '../../../core/widgets/kanora_page.dart';
import '../data/achievements_api.dart';
import '../models/achievement_models.dart';

class AchievementsPage extends StatefulWidget {
  const AchievementsPage({super.key});
  @override
  State<AchievementsPage> createState() => _AchievementsPageState();
}

class _AchievementsPageState extends State<AchievementsPage> {
  final _api = AchievementsApi();
  AchievementData? _data;
  Object? _error;
  bool _loading = true;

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
      final data = await _api.fetchAchievements();
      if (mounted)
        setState(() {
          _data = data;
          _loading = false;
        });
    } catch (e) {
      if (mounted)
        setState(() {
          _error = e;
          _loading = false;
        });
    }
  }

  @override
  Widget build(BuildContext context) {
    return KanoraPage(
      title: 'Achievements',
      subtitle: 'Little milestones on your Japanese journey. 🌸',
      child: _loading
          ? const Padding(
              padding: EdgeInsets.all(48),
              child: Center(child: CircularProgressIndicator()))
          : _error != null
              ? _ErrorState(onRetry: _load)
              : _buildContent(context, _data!),
    );
  }

  Widget _buildContent(BuildContext context, AchievementData data) {
    final all = data.achievements;
    final unlocked = all.where((a) => a.unlocked).length;
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      _HeroCard(
          unlocked: unlocked,
          total: all.length,
          xp: data.stats.xp,
          streak: data.stats.streakCount),
      const SizedBox(height: 18),
      Row(children: [
        Text('Your badges', style: Theme.of(context).textTheme.titleLarge),
        const Spacer(),
        Text('$unlocked / ${all.length} unlocked',
            style: Theme.of(context).textTheme.bodySmall),
      ]),
      const SizedBox(height: 10),
      ...all.map((achievement) => Padding(
          padding: const EdgeInsets.only(bottom: 10),
          child: _AchievementTile(achievement: achievement))),
    ]);
  }
}

class _HeroCard extends StatelessWidget {
  const _HeroCard(
      {required this.unlocked,
      required this.total,
      required this.xp,
      required this.streak});
  final int unlocked, total, xp, streak;
  @override
  Widget build(BuildContext context) {
    final ratio = total == 0 ? 0.0 : unlocked / total;
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
          gradient: const LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: [KanoraColors.softPeach, KanoraColors.softLavender]),
          borderRadius: BorderRadius.circular(24),
          border: Border.all(color: KanoraColors.border)),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        const Text('🌸', style: TextStyle(fontSize: 34)),
        const SizedBox(height: 8),
        Text('Your Sakura journey',
            style: Theme.of(context).textTheme.titleLarge),
        const SizedBox(height: 4),
        Text('Keep learning a little every day. Every badge is a small bloom.',
            style: Theme.of(context).textTheme.bodyMedium),
        const SizedBox(height: 16),
        ClipRRect(
            borderRadius: BorderRadius.circular(8),
            child: LinearProgressIndicator(value: ratio, minHeight: 9)),
        const SizedBox(height: 12),
        Row(children: [
          _Stat(label: 'Badges', value: '$unlocked/$total'),
          _Stat(label: 'XP', value: '$xp'),
          _Stat(label: 'Streak', value: '$streak days'),
        ]),
      ]),
    );
  }
}

class _Stat extends StatelessWidget {
  const _Stat({required this.label, required this.value});
  final String label, value;
  @override
  Widget build(BuildContext context) => Expanded(
          child:
              Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(value,
            style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 16)),
        const SizedBox(height: 2),
        Text(label, style: Theme.of(context).textTheme.bodySmall)
      ]));
}

class _AchievementTile extends StatelessWidget {
  const _AchievementTile({required this.achievement});
  final Achievement achievement;
  Color get bg {
    switch (achievement.accent) {
      case AchievementAccent.peach:
        return KanoraColors.softPeach;
      case AchievementAccent.rose:
        return const Color(0xFFFFE8ED);
      case AchievementAccent.green:
        return KanoraColors.softGreen;
      case AchievementAccent.lavender:
        return KanoraColors.softLavender;
      case AchievementAccent.blue:
        return KanoraColors.softBlue;
    }
  }

  @override
  Widget build(BuildContext context) {
    return KanoraCard(
        child: Row(children: [
      Container(
          width: 54,
          height: 54,
          alignment: Alignment.center,
          decoration: BoxDecoration(
              color: achievement.unlocked ? bg : KanoraColors.background,
              shape: BoxShape.circle),
          child: Text(achievement.unlocked ? achievement.icon : '🔒',
              style: const TextStyle(fontSize: 25))),
      const SizedBox(width: 14),
      Expanded(
          child:
              Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(achievement.title,
            style: const TextStyle(fontWeight: FontWeight.w800)),
        const SizedBox(height: 3),
        Text(achievement.description,
            style: Theme.of(context).textTheme.bodySmall),
        if (!achievement.unlocked) ...[
          const SizedBox(height: 8),
          ClipRRect(
              borderRadius: BorderRadius.circular(6),
              child: LinearProgressIndicator(
                  value: achievement.progress, minHeight: 6)),
          const SizedBox(height: 3),
          Text(
              '${achievement.current.clamp(0, achievement.target)} / ${achievement.target}',
              style: Theme.of(context).textTheme.labelSmall),
        ],
      ])),
      if (achievement.unlocked)
        const Icon(Icons.check_circle_rounded, color: KanoraColors.green),
    ]));
  }
}

class _ErrorState extends StatelessWidget {
  const _ErrorState({required this.onRetry});
  final VoidCallback onRetry;
  @override
  Widget build(BuildContext context) => Center(
          child: Column(children: [
        const Icon(Icons.cloud_off_outlined, size: 44),
        const SizedBox(height: 10),
        const Text('Could not load achievements.'),
        const SizedBox(height: 10),
        TextButton(onPressed: onRetry, child: const Text('Try again'))
      ]));
}
