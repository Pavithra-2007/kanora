import 'package:dio/dio.dart';

import '../../../core/constants/api_constants.dart';
import '../../../core/network/api_client.dart';
import '../../home/models/dashboard_models.dart';
import '../models/progress_models.dart';

class ProgressApi {
  ProgressApi({ApiClient? apiClient}) : _api = apiClient ?? ApiClient();

  final ApiClient _api;

  Future<ProgressData> fetchProgress() async {
    final results = await Future.wait([
      _api.dio.get(ApiConstants.progressStats),
      _api.dio.get(ApiConstants.progress),
      _api.dio.get(ApiConstants.lessons,
          queryParameters: {'level': 'N5', 'limit': 100}),
    ]);

    final statsBody = _body(results[0]);
    final progressBody = _body(results[1]);
    final lessonsBody = _body(results[2]);

    final stats = DashboardStats.fromJson(
      Map<String, dynamic>.from(statsBody['stats'] as Map? ?? const {}),
    );
    final summary = DashboardSummary.fromJson(
      Map<String, dynamic>.from(progressBody['summary'] as Map? ?? const {}),
    );

    final lessonJson = (lessonsBody['lessons'] as List? ?? const [])
        .map((item) => Map<String, dynamic>.from(item as Map))
        .toList();
    final progressJson = (progressBody['lessons'] as List? ?? const [])
        .map((item) => Map<String, dynamic>.from(item as Map))
        .toList();

    final progressById = <String, Map<String, dynamic>>{};
    for (final item in progressJson) {
      final lesson = item['lessonId'];
      final id = lesson is Map
          ? '${lesson['_id'] ?? lesson['id'] ?? ''}'
          : '${lesson ?? ''}';
      if (id.isNotEmpty) progressById[id] = item;
    }

    final lessons = lessonJson.map((json) {
      final id = '${json['_id'] ?? json['id'] ?? ''}';
      final progress = progressById[id];
      return ProgressLesson.fromJson(
        json,
        completed: progress?['completed'] == true,
        progressPercent: (progress?['progressPercent'] as num?)?.toDouble() ??
            (progress?['completed'] == true ? 100 : 0),
      );
    }).toList()
      ..sort((a, b) => a.orderIndex.compareTo(b.orderIndex));

    return ProgressData(stats: stats, summary: summary, lessons: lessons);
  }

  Map<String, dynamic> _body(Response<dynamic> response) {
    final root = Map<String, dynamic>.from(response.data as Map);
    return Map<String, dynamic>.from(root['data'] as Map? ?? const {});
  }
}
