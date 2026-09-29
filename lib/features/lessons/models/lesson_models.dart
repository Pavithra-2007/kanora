class LessonSummary {
  const LessonSummary({
    required this.id,
    required this.title,
    required this.description,
    required this.category,
    required this.level,
    required this.orderIndex,
    required this.completed,
    required this.progressPercent,
  });

  final String id;
  final String title;
  final String description;
  final String category;
  final String level;
  final int orderIndex;
  final bool completed;
  final double progressPercent;

  factory LessonSummary.fromJson(Map<String, dynamic> json,
      {bool? completed, double? progressPercent}) {
    return LessonSummary(
      id: '${json['id'] ?? json['_id'] ?? ''}',
      title: '${json['title'] ?? 'Untitled lesson'}',
      description: '${json['description'] ?? ''}',
      category: '${json['category'] ?? 'vocabulary'}',
      level: '${json['level'] ?? 'N5'}',
      orderIndex: (json['orderIndex'] as num?)?.toInt() ?? 0,
      completed: completed ?? json['completed'] == true,
      progressPercent:
          progressPercent ?? (json['progressPercent'] as num?)?.toDouble() ?? 0,
    );
  }
}

class LessonContentItem {
  const LessonContentItem({
    required this.id,
    required this.contentType,
    required this.japaneseText,
    required this.hiragana,
    required this.romaji,
    required this.englishMeaning,
    required this.exampleSentence,
    required this.exampleTranslation,
    required this.orderIndex,
  });

  final String id;
  final String contentType;
  final String japaneseText;
  final String hiragana;
  final String romaji;
  final String englishMeaning;
  final String exampleSentence;
  final String exampleTranslation;
  final int orderIndex;

  factory LessonContentItem.fromJson(Map<String, dynamic> json) =>
      LessonContentItem(
        id: '${json['id'] ?? ''}',
        contentType: '${json['contentType'] ?? ''}',
        japaneseText: '${json['japaneseText'] ?? ''}',
        hiragana: '${json['hiragana'] ?? ''}',
        romaji: '${json['romaji'] ?? ''}',
        englishMeaning: '${json['englishMeaning'] ?? ''}',
        exampleSentence: '${json['exampleSentence'] ?? ''}',
        exampleTranslation: '${json['exampleTranslation'] ?? ''}',
        orderIndex: (json['orderIndex'] as num?)?.toInt() ?? 0,
      );
}

class LessonExercisePreview {
  const LessonExercisePreview({
    required this.id,
    required this.type,
    required this.question,
    required this.options,
    required this.difficulty,
    required this.points,
  });

  final String id;
  final String type;
  final String question;
  final List<String> options;
  final String difficulty;
  final int points;

  factory LessonExercisePreview.fromJson(Map<String, dynamic> json) =>
      LessonExercisePreview(
        id: '${json['id'] ?? ''}',
        type: '${json['type'] ?? 'mcq'}',
        question: '${json['question'] ?? ''}',
        options:
            (json['options'] as List? ?? const []).map((e) => '$e').toList(),
        difficulty: '${json['difficulty'] ?? 'easy'}',
        points: (json['points'] as num?)?.toInt() ?? 0,
      );
}

class LessonProgressInfo {
  const LessonProgressInfo(
      {this.completed = false,
      this.progressPercent = 0,
      this.score = 0,
      this.accuracy = 0,
      this.totalQuestions = 0,
      this.correctAnswers = 0});
  final bool completed;
  final double progressPercent;
  final int score;
  final double accuracy;
  final int totalQuestions;
  final int correctAnswers;

  factory LessonProgressInfo.fromJson(Map<String, dynamic>? json) {
    final data = json ?? const <String, dynamic>{};
    return LessonProgressInfo(
      completed: data['completed'] == true,
      progressPercent: (data['completionPercent'] as num?)?.toDouble() ??
          (data['progressPercent'] as num?)?.toDouble() ??
          0,
      score: (data['score'] as num?)?.toInt() ?? 0,
      accuracy: (data['accuracy'] as num?)?.toDouble() ?? 0,
      totalQuestions: (data['totalQuestions'] as num?)?.toInt() ?? 0,
      correctAnswers: (data['correctAnswers'] as num?)?.toInt() ?? 0,
    );
  }
}

class LessonDetailData {
  const LessonDetailData(
      {required this.lesson,
      required this.content,
      required this.exercises,
      required this.progress});
  final LessonSummary lesson;
  final List<LessonContentItem> content;
  final List<LessonExercisePreview> exercises;
  final LessonProgressInfo progress;
}
