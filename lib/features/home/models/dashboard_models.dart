class DashboardStats {
  const DashboardStats({
    required this.xp,
    required this.streakCount,
    required this.completedLessons,
    required this.practiceCount,
    required this.accuracy,
  });

  final int xp;
  final int streakCount;
  final int completedLessons;
  final int practiceCount;
  final double accuracy;

  factory DashboardStats.fromJson(Map<String, dynamic> json) {
    return DashboardStats(
      xp: (json['xp'] as num?)?.toInt() ?? 0,
      streakCount: (json['streakCount'] as num?)?.toInt() ?? 0,
      completedLessons: (json['completedLessons'] as num?)?.toInt() ?? 0,
      practiceCount: (json['practiceCount'] as num?)?.toInt() ?? 0,
      accuracy: (json['accuracy'] as num?)?.toDouble() ?? 0,
    );
  }
}

class DashboardSummary {
  const DashboardSummary({
    required this.completedLessons,
    required this.totalLessons,
    required this.completionPercent,
    required this.practiceCount,
    required this.accuracy,
    required this.totalXpFromPractice,
  });

  final int completedLessons;
  final int totalLessons;
  final double completionPercent;
  final int practiceCount;
  final double accuracy;
  final int totalXpFromPractice;

  factory DashboardSummary.fromJson(Map<String, dynamic> json) {
    return DashboardSummary(
      completedLessons: (json['completedLessons'] as num?)?.toInt() ?? 0,
      totalLessons: (json['totalLessons'] as num?)?.toInt() ?? 0,
      completionPercent: (json['completionPercent'] as num?)?.toDouble() ?? 0,
      practiceCount: (json['practiceCount'] as num?)?.toInt() ?? 0,
      accuracy: (json['accuracy'] as num?)?.toDouble() ?? 0,
      totalXpFromPractice: (json['totalXpFromPractice'] as num?)?.toInt() ?? 0,
    );
  }
}

class DashboardLesson {
  const DashboardLesson({
    required this.id,
    required this.title,
    required this.category,
    required this.level,
    required this.orderIndex,
    this.description = '',
    this.completed = false,
    this.progressPercent = 0,
  });

  final String id;
  final String title;
  final String category;
  final String level;
  final int orderIndex;
  final String description;
  final bool completed;
  final double progressPercent;

  factory DashboardLesson.fromJson(Map<String, dynamic> json,
      {bool completed = false, double progressPercent = 0}) {
    return DashboardLesson(
      id: '${json['_id'] ?? json['id'] ?? ''}',
      title: '${json['title'] ?? 'Japanese Lesson'}',
      category: '${json['category'] ?? 'Vocabulary'}',
      level: '${json['level'] ?? 'N5'}',
      orderIndex: (json['orderIndex'] as num?)?.toInt() ?? 0,
      description: '${json['description'] ?? ''}',
      completed: completed,
      progressPercent: progressPercent,
    );
  }
}

class DashboardData {
  const DashboardData(
      {required this.stats, required this.summary, required this.lessons});

  final DashboardStats stats;
  final DashboardSummary summary;
  final List<DashboardLesson> lessons;

  DashboardLesson? get nextLesson {
    for (final lesson in lessons) {
      if (!lesson.completed) return lesson;
    }
    return lessons.isEmpty ? null : lessons.first;
  }
}
