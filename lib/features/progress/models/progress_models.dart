import '../../home/models/dashboard_models.dart';

class ProgressLesson {
  const ProgressLesson({
    required this.id,
    required this.title,
    required this.category,
    required this.level,
    required this.orderIndex,
    required this.completed,
    required this.progressPercent,
  });

  final String id;
  final String title;
  final String category;
  final String level;
  final int orderIndex;
  final bool completed;
  final double progressPercent;

  factory ProgressLesson.fromJson(
    Map<String, dynamic> json, {
    bool completed = false,
    double progressPercent = 0,
  }) {
    return ProgressLesson(
      id: '${json['_id'] ?? json['id'] ?? ''}',
      title: '${json['title'] ?? 'Japanese Lesson'}',
      category: '${json['category'] ?? 'Other'}',
      level: '${json['level'] ?? 'N5'}',
      orderIndex: (json['orderIndex'] as num?)?.toInt() ?? 0,
      completed: completed,
      progressPercent: progressPercent.clamp(0, 100),
    );
  }
}

class ProgressData {
  const ProgressData(
      {required this.stats, required this.summary, required this.lessons});

  final DashboardStats stats;
  final DashboardSummary summary;
  final List<ProgressLesson> lessons;

  Map<String, CategoryProgress> get categories {
    final result = <String, CategoryProgress>{};
    for (final lesson in lessons) {
      final current = result[lesson.category] ??
          const CategoryProgress(total: 0, completed: 0, averagePercent: 0);
      result[lesson.category] = CategoryProgress(
        total: current.total + 1,
        completed: current.completed + (lesson.completed ? 1 : 0),
        averagePercent: ((current.averagePercent * current.total) +
                lesson.progressPercent) /
            (current.total + 1),
      );
    }
    return result;
  }
}

class CategoryProgress {
  const CategoryProgress(
      {required this.total,
      required this.completed,
      required this.averagePercent});

  final int total;
  final int completed;
  final double averagePercent;
}
