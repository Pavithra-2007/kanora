import 'package:dio/dio.dart';

import '../../../core/network/api_client.dart';
import '../models/practice_models.dart';

class PracticeApi {
  PracticeApi({ApiClient? apiClient}) : _api = apiClient ?? ApiClient();
  final ApiClient _api;

  Future<StartPracticeResult> start(String lessonId) async {
    final response =
        await _api.dio.post('/practice/start', data: {'lessonId': lessonId});
    final data = _body(response);
    final session = PracticeSessionInfo.fromJson(
        Map<String, dynamic>.from(data['session'] as Map? ?? const {}));
    final exercises = (data['exercises'] as List? ?? const [])
        .map((item) =>
            PracticeExercise.fromJson(Map<String, dynamic>.from(item as Map)))
        .toList();
    final lesson = data['lesson'] as Map?;
    return StartPracticeResult(
        session: session,
        exercises: exercises,
        lessonTitle: '${lesson?['title'] ?? ''}');
  }

  Future<AnswerResult> answer(
      {required String sessionId,
      required String exerciseId,
      required String selectedAnswer}) async {
    final response = await _api.dio.post('/practice/$sessionId/answer',
        data: {'exerciseId': exerciseId, 'selectedAnswer': selectedAnswer});
    final data = _body(response);
    return AnswerResult.fromJson(
        Map<String, dynamic>.from(data['result'] as Map? ?? const {}));
  }

  Future<CompletionResult> complete(String sessionId) async {
    final response = await _api.dio.post('/practice/$sessionId/complete');
    final data = _body(response);
    final session =
        Map<String, dynamic>.from(data['session'] as Map? ?? const {});
    final user = Map<String, dynamic>.from(data['user'] as Map? ?? const {});
    return CompletionResult(
      accuracy: (session['accuracy'] as num?)?.toDouble() ?? 0,
      xpEarned: (session['xpEarned'] as num?)?.toInt() ?? 0,
      correctAnswers: (session['correctAnswers'] as num?)?.toInt() ?? 0,
      totalQuestions: (session['totalQuestions'] as num?)?.toInt() ?? 0,
      newXp: (user['xp'] as num?)?.toInt() ?? 0,
      streak: (user['streakCount'] as num?)?.toInt() ?? 0,
    );
  }

  Map<String, dynamic> _body(Response<dynamic> response) {
    final root = Map<String, dynamic>.from(response.data as Map);
    return Map<String, dynamic>.from(root['data'] as Map? ?? const {});
  }
}
