import 'package:dio/dio.dart';

import '../constants/api_constants.dart';
import '../storage/token_storage.dart';

class ApiClient {
  ApiClient({TokenStorage? tokenStorage})
      : _tokenStorage = tokenStorage ?? TokenStorage(),
        dio = Dio(BaseOptions(
          baseUrl: ApiConstants.baseUrl,
          connectTimeout: const Duration(seconds: 10),
          receiveTimeout: const Duration(seconds: 20),
          headers: {'Content-Type': 'application/json'},
        )) {
    dio.interceptors.add(_MockInterceptor());
    dio.interceptors.add(_AuthInterceptor(dio, _tokenStorage));
  }

  final Dio dio;
  final TokenStorage _tokenStorage;
}

class _AuthInterceptor extends Interceptor {
  _AuthInterceptor(this._dio, this._tokenStorage);

  final Dio _dio;
  final TokenStorage _tokenStorage;
  Future<bool>? _refreshing;

  @override
  Future<void> onRequest(
      RequestOptions options, RequestInterceptorHandler handler) async {
    final token = await _tokenStorage.getAccessToken();
    if (token != null && token.isNotEmpty)
      options.headers['Authorization'] = 'Bearer $token';
    handler.next(options);
  }

  @override
  Future<void> onError(
      DioException err, ErrorInterceptorHandler handler) async {
    final request = err.requestOptions;
    final isAuthEndpoint = request.path.endsWith(ApiConstants.login) ||
        request.path.endsWith(ApiConstants.register) ||
        request.path.endsWith(ApiConstants.refresh);

    if (err.response?.statusCode != 401 ||
        isAuthEndpoint ||
        request.extra['retried'] == true) {
      handler.next(err);
      return;
    }

    final refreshed = await _refreshAccessToken();
    if (!refreshed) {
      await _tokenStorage.clear();
      handler.next(err);
      return;
    }

    final newToken = await _tokenStorage.getAccessToken();
    if (newToken == null || newToken.isEmpty) {
      handler.next(err);
      return;
    }

    request
      ..extra['retried'] = true
      ..headers['Authorization'] = 'Bearer $newToken';

    try {
      final response = await _dio.fetch(request);
      handler.resolve(response);
    } on DioException catch (retryError) {
      handler.next(retryError);
    }
  }

  Future<bool> _refreshAccessToken() async {
    _refreshing ??= _performRefresh();
    try {
      return await _refreshing!;
    } finally {
      _refreshing = null;
    }
  }

  Future<bool> _performRefresh() async {
    final refreshToken = await _tokenStorage.getRefreshToken();
    if (refreshToken == null || refreshToken.isEmpty) return false;

    try {
      final response = await Dio(BaseOptions(
        baseUrl: ApiConstants.baseUrl,
        connectTimeout: const Duration(seconds: 10),
        receiveTimeout: const Duration(seconds: 20),
        headers: {'Content-Type': 'application/json'},
      )).post(ApiConstants.refresh, data: {'refreshToken': refreshToken});

      final body = Map<String, dynamic>.from(response.data as Map);
      final data = Map<String, dynamic>.from(body['data'] as Map? ?? const {});
      final accessToken = '${data['accessToken'] ?? ''}';
      final newRefreshToken = '${data['refreshToken'] ?? ''}';
      if (accessToken.isEmpty || newRefreshToken.isEmpty) return false;

      await _tokenStorage.saveTokens(
          accessToken: accessToken, refreshToken: newRefreshToken);
      return true;
    } catch (_) {
      return false;
    }
  }
}

class _MockInterceptor extends Interceptor {
  @override
  void onRequest(RequestOptions options, RequestInterceptorHandler handler) {
    if (options.path.contains('/auth/register') || options.path.contains('/auth/login') || options.path.contains('/auth/refresh')) {
      handler.resolve(Response(
        requestOptions: options,
        statusCode: 200,
        data: {'data': {'user': {'id': '1', 'name': 'Demo User', 'email': 'demo@example.com', 'role': 'user'}, 'accessToken': 'mock_access_token', 'refreshToken': 'mock_refresh_token'}}
      ));
      return;
    }
    if (options.path.contains('/auth/me')) {
      handler.resolve(Response(
        requestOptions: options,
        statusCode: 200,
        data: {'data': {'user': {'id': '1', 'name': 'Demo User', 'email': 'demo@example.com', 'role': 'user'}}}
      ));
      return;
    }
    if (options.path.contains('/progress/stats')) {
      handler.resolve(Response(requestOptions: options, statusCode: 200, data: {'data': {'stats': {'totalXp': 100, 'streak': 5, 'completedLessons': 2, 'accuracy': 95}}}));
      return;
    }
    if (options.path.contains('/progress')) {
      handler.resolve(Response(requestOptions: options, statusCode: 200, data: {'data': {'summary': {'dailyXp': 50, 'weeklyXp': 150}, 'lessons': []}}));
      return;
    }
    if (options.path.contains('/lessons')) {
      handler.resolve(Response(requestOptions: options, statusCode: 200, data: {'data': {'lessons': []}}));
      return;
    }
    handler.next(options);
  }
}
