import 'package:dio/dio.dart';

import '../../../core/constants/api_constants.dart';
import '../../../core/network/api_client.dart';
import '../models/sensei_models.dart';

class SenseiApi {
  SenseiApi({ApiClient? apiClient}) : _api = apiClient ?? ApiClient();

  final ApiClient _api;

  Future<SenseiChatResult> sendMessage({
    required String message,
    required SenseiMode mode,
    String? sessionId,
  }) async {
    final response = await _api.dio.post(
      ApiConstants.senseiChat,
      data: {
        'message': message,
        'mode': mode.apiValue,
        if (sessionId != null && sessionId.isNotEmpty) 'sessionId': sessionId,
      },
    );
    final body = _body(response);
    return SenseiChatResult.fromJson(body);
  }

  Future<List<SenseiSession>> fetchSessions() async {
    final response = await _api.dio.get(ApiConstants.senseiSessions);
    final body = _body(response);
    return (body['sessions'] as List? ?? const [])
        .map((item) =>
            SenseiSession.fromJson(Map<String, dynamic>.from(item as Map)))
        .where((session) => session.id.isNotEmpty)
        .toList();
  }

  Future<SenseiSessionDetail> fetchSession(String sessionId) async {
    final response = await _api.dio.get(ApiConstants.senseiSession(sessionId));
    final body = _body(response);
    final session = SenseiSession.fromJson(
        Map<String, dynamic>.from(body['session'] as Map? ?? const {}));
    final messages = (body['messages'] as List? ?? const [])
        .map((item) =>
            SenseiMessage.fromJson(Map<String, dynamic>.from(item as Map)))
        .toList();
    return SenseiSessionDetail(session: session, messages: messages);
  }

  Map<String, dynamic> _body(Response<dynamic> response) {
    final root = Map<String, dynamic>.from(response.data as Map);
    return Map<String, dynamic>.from(root['data'] as Map? ?? const {});
  }
}

class SenseiSessionDetail {
  const SenseiSessionDetail({required this.session, required this.messages});

  final SenseiSession session;
  final List<SenseiMessage> messages;
}
