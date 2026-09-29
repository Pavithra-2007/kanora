class PracticeExercise {
  const PracticeExercise(
      {required this.id,
      required this.type,
      required this.question,
      required this.options,
      required this.difficulty,
      required this.points});
  final String id;
  final String type;
  final String question;
  final List<String> options;
  final String difficulty;
  final int points;

  factory PracticeExercise.fromJson(Map<String, dynamic> json) =>
      PracticeExercise(
        id: '${json['id'] ?? json['_id'] ?? ''}',
        type: '${json['type'] ?? 'mcq'}',
        question: '${json['question'] ?? ''}',
        options:
            (json['options'] as List? ?? const []).map((e) => '$e').toList(),
        difficulty: '${json['difficulty'] ?? 'easy'}',
        points: (json['points'] as num?)?.toInt() ?? 0,
      );
}

class PracticeSessionInfo {
  const PracticeSessionInfo(
      {required this.id,
      required this.lessonId,
      required this.totalQuestions,
      required this.status,
      this.correctAnswers = 0,
      this.score = 0,
      this.accuracy = 0,
      this.xpEarned = 0});
  final String id;
  final String lessonId;
  final int totalQuestions;
  final String status;
  final int correctAnswers;
  final int score;
  final double accuracy;
  final int xpEarned;

  factory PracticeSessionInfo.fromJson(Map<String, dynamic> json) =>
      PracticeSessionInfo(
        id: '${json['id'] ?? json['_id'] ?? ''}',
        lessonId:
            '${json['lessonId'] is Map ? (json['lessonId']['id'] ?? json['lessonId']['_id']) : (json['lessonId'] ?? '')}',
        totalQuestions: (json['totalQuestions'] as num?)?.toInt() ?? 0,
        status: '${json['status'] ?? 'active'}',
        correctAnswers: (json['correctAnswers'] as num?)?.toInt() ?? 0,
        score: (json['score'] as num?)?.toInt() ?? 0,
        accuracy: (json['accuracy'] as num?)?.toDouble() ?? 0,
        xpEarned: (json['xpEarned'] as num?)?.toInt() ?? 0,
      );
}

class StartPracticeResult {
  const StartPracticeResult(
      {required this.session, required this.exercises, this.lessonTitle = ''});
  final PracticeSessionInfo session;
  final List<PracticeExercise> exercises;
  final String lessonTitle;
}

class AnswerResult {
  const AnswerResult(
      {required this.isCorrect,
      required this.pointsEarned,
      required this.correctAnswer,
      required this.explanation});
  final bool isCorrect;
  final int pointsEarned;
  final String correctAnswer;
  final String explanation;

  factory AnswerResult.fromJson(Map<String, dynamic> json) => AnswerResult(
        isCorrect: json['isCorrect'] == true,
        pointsEarned: (json['pointsEarned'] as num?)?.toInt() ?? 0,
        correctAnswer: '${json['correctAnswer'] ?? ''}',
        explanation: '${json['explanation'] ?? ''}',
      );
}

class CompletionResult {
  const CompletionResult(
      {required this.accuracy,
      required this.xpEarned,
      required this.correctAnswers,
      required this.totalQuestions,
      required this.newXp,
      required this.streak});
  final double accuracy;
  final int xpEarned;
  final int correctAnswers;
  final int totalQuestions;
  final int newXp;
  final int streak;
}
