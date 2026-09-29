import 'package:dio/dio.dart';

import '../../../core/constants/api_constants.dart';
import '../../../core/network/api_client.dart';
import '../models/lesson_models.dart';

class LessonsApi {
  LessonsApi({ApiClient? apiClient}) : _api = apiClient ?? ApiClient();

  final ApiClient _api;

  Future<List<LessonSummary>> fetchLessons({String level = 'N5'}) async {
    final response = await _api.dio.get(
      ApiConstants.lessons,
      queryParameters: {'level': level, 'limit': 100},
    );
    final body = _body(response);
    return (body['lessons'] as List? ?? const [])
        .map((item) =>
            LessonSummary.fromJson(Map<String, dynamic>.from(item as Map)))
        .toList();
  }

  Future<LessonDetailData> fetchLesson(String lessonId) async {
    final results = await Future.wait([
      _api.dio.get('${ApiConstants.lessons}/$lessonId'),
      _api.dio.get('${ApiConstants.lessons}/$lessonId/content',
          queryParameters: {'limit': 200}),
      _api.dio.get('${ApiConstants.lessons}/$lessonId/exercises',
          queryParameters: {'limit': 50}),
      _api.dio.get('${ApiConstants.progress}/$lessonId'),
    ]);

    final lessonBody = _body(results[0]);
    final contentBody = _body(results[1]);
    final exercisesBody = _body(results[2]);
    final progressBody = _body(results[3]);

    final lesson = LessonSummary.fromJson(
      Map<String, dynamic>.from(lessonBody['lesson'] as Map? ?? const {}),
      completed: (progressBody['progress'] as Map?)?['completed'] == true,
      progressPercent:
          ((progressBody['progress'] as Map?)?['progressPercent'] as num?)
                  ?.toDouble() ??
              0,
    );

    final content = (contentBody['content'] as List? ?? const [])
        .map((item) =>
            LessonContentItem.fromJson(Map<String, dynamic>.from(item as Map)))
        .toList();

    final exercises = (exercisesBody['exercises'] as List? ?? const [])
        .map((item) => LessonExercisePreview.fromJson(
            Map<String, dynamic>.from(item as Map)))
        .toList();

    final progress = LessonProgressInfo.fromJson(
      progressBody['progress'] as Map<String, dynamic>?,
    );
    return LessonDetailData(
        lesson: lesson,
        content: content,
        exercises: exercises,
        progress: progress);
  }

  Map<String, dynamic> _body(Response<dynamic> response) {
    final root = Map<String, dynamic>.from(response.data as Map);
    return Map<String, dynamic>.from(root['data'] as Map? ?? const {});
  }
}
