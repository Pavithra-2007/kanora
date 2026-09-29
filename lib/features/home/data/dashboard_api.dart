import 'package:dio/dio.dart';

import '../../../core/constants/api_constants.dart';
import '../../../core/network/api_client.dart';
import '../models/dashboard_models.dart';

class DashboardApi {
  DashboardApi({ApiClient? apiClient}) : _api = apiClient ?? ApiClient();

  final ApiClient _api;

  Future<DashboardData> fetchDashboard() async {
    final results = await Future.wait([
      _api.dio.get(ApiConstants.progressStats),
      _api.dio.get(ApiConstants.progress),
      _api.dio.get(ApiConstants.lessons,
          queryParameters: {'level': 'N5', 'limit': 20}),
    ]);

    final statsBody = _body(results[0]);
    final progressBody = _body(results[1]);
    final lessonsBody = _body(results[2]);

    final stats = DashboardStats.fromJson(
        Map<String, dynamic>.from(statsBody['stats'] as Map? ?? const {}));
    final summary = DashboardSummary.fromJson(
        Map<String, dynamic>.from(progressBody['summary'] as Map? ?? const {}));

    final progressItems = (progressBody['lessons'] as List? ?? const [])
        .map((item) => Map<String, dynamic>.from(item as Map))
        .toList();
    final progressByLessonId = <String, Map<String, dynamic>>{};
    for (final item in progressItems) {
      final rawLesson = item['lessonId'];
      if (rawLesson is Map) {
        final lessonId = '${rawLesson['_id'] ?? rawLesson['id'] ?? ''}';
        if (lessonId.isNotEmpty) progressByLessonId[lessonId] = item;
      }
    }

    final lessons = (lessonsBody['lessons'] as List? ?? const []).map((item) {
      final json = Map<String, dynamic>.from(item as Map);
      final id = '${json['_id'] ?? json['id'] ?? ''}';
      final progress = progressByLessonId[id];
      final completed = progress?['completed'] == true;
      final percent = (progress?['progressPercent'] as num?)?.toDouble() ??
          (completed ? 100 : 0);
      return DashboardLesson.fromJson(json,
          completed: completed, progressPercent: percent);
    }).toList();

    return DashboardData(stats: stats, summary: summary, lessons: lessons);
  }

  Map<String, dynamic> _body(Response<dynamic> response) {
    final root = Map<String, dynamic>.from(response.data as Map);
    return Map<String, dynamic>.from(root['data'] as Map? ?? const {});
  }
}
