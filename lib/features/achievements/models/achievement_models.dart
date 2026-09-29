import '../../home/models/dashboard_models.dart';
import '../../progress/models/progress_models.dart';

class Achievement {
  const Achievement({
    required this.id,
    required this.title,
    required this.description,
    required this.icon,
    required this.current,
    required this.target,
    required this.unlocked,
    required this.accent,
  });

  final String id;
  final String title;
  final String description;
  final String icon;
  final int current;
  final int target;
  final bool unlocked;
  final AchievementAccent accent;

  double get progress =>
      target <= 0 ? 1 : (current / target).clamp(0, 1).toDouble();
}

enum AchievementAccent { peach, rose, green, lavender, blue }

class AchievementData {
  const AchievementData(
      {required this.stats, required this.summary, required this.lessons});

  final DashboardStats stats;
  final DashboardSummary summary;
  final List<ProgressLesson> lessons;

  List<Achievement> get achievements {
    final completed = summary.completedLessons;
    final lessonsTotal = summary.totalLessons;
    final xp = stats.xp;
    final streak = stats.streakCount;
    final practice = stats.practiceCount;
    final accuracy = stats.accuracy.round();

    return [
      Achievement(
          id: 'first-step',
          title: 'First Step',
          description: 'Complete your first lesson.',
          icon: '🌱',
          current: completed,
          target: 1,
          unlocked: completed >= 1,
          accent: AchievementAccent.green),
      Achievement(
          id: 'hiragana-beginner',
          title: 'Hiragana Hello',
          description: 'Finish 3 lessons on your N5 journey.',
          icon: '🌸',
          current: completed,
          target: 3,
          unlocked: completed >= 3,
          accent: AchievementAccent.rose),
      Achievement(
          id: 'lesson-lover',
          title: 'Lesson Lover',
          description: 'Complete 5 lessons.',
          icon: '📚',
          current: completed,
          target: 5,
          unlocked: completed >= 5,
          accent: AchievementAccent.lavender),
      Achievement(
          id: 'n5-explorer',
          title: 'N5 Explorer',
          description: 'Complete every available N5 lesson.',
          icon: '🗻',
          current: completed,
          target: lessonsTotal == 0 ? 1 : lessonsTotal,
          unlocked: lessonsTotal > 0 && completed >= lessonsTotal,
          accent: AchievementAccent.blue),
      Achievement(
          id: 'practice-starter',
          title: 'Practice Starter',
          description: 'Finish 5 practice sessions.',
          icon: '⚡',
          current: practice,
          target: 5,
          unlocked: practice >= 5,
          accent: AchievementAccent.peach),
      Achievement(
          id: 'practice-master',
          title: 'Practice Master',
          description: 'Finish 20 practice sessions.',
          icon: '🎯',
          current: practice,
          target: 20,
          unlocked: practice >= 20,
          accent: AchievementAccent.rose),
      Achievement(
          id: 'streak-3',
          title: 'Little Streak',
          description: 'Keep learning for 3 days.',
          icon: '🔥',
          current: streak,
          target: 3,
          unlocked: streak >= 3,
          accent: AchievementAccent.peach),
      Achievement(
          id: 'streak-7',
          title: 'Seven-Day Sakura',
          description: 'Keep learning for 7 days.',
          icon: '🌸',
          current: streak,
          target: 7,
          unlocked: streak >= 7,
          accent: AchievementAccent.rose),
      Achievement(
          id: 'xp-100',
          title: 'XP Bloom',
          description: 'Earn 100 XP.',
          icon: '✨',
          current: xp,
          target: 100,
          unlocked: xp >= 100,
          accent: AchievementAccent.lavender),
      Achievement(
          id: 'xp-500',
          title: 'XP Journey',
          description: 'Earn 500 XP.',
          icon: '💮',
          current: xp,
          target: 500,
          unlocked: xp >= 500,
          accent: AchievementAccent.blue),
      Achievement(
          id: 'accuracy-80',
          title: 'Sharp Learner',
          description: 'Reach 80% practice accuracy.',
          icon: '🎐',
          current: accuracy,
          target: 80,
          unlocked: accuracy >= 80,
          accent: AchievementAccent.green),
      Achievement(
          id: 'accuracy-90',
          title: 'Sakura Scholar',
          description: 'Reach 90% practice accuracy.',
          icon: '👘',
          current: accuracy,
          target: 90,
          unlocked: accuracy >= 90,
          accent: AchievementAccent.rose),
    ];
  }
}
