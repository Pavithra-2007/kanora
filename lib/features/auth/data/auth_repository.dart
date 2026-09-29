import 'package:dio/dio.dart';

import '../../../core/network/api_client.dart';
import '../../../core/storage/token_storage.dart';
import '../models/auth_user.dart';
import 'auth_api.dart';

class AuthRepository {
  AuthRepository({ApiClient? apiClient, TokenStorage? tokenStorage})
      : _tokenStorage = tokenStorage ?? TokenStorage(),
        _api = AuthApi(apiClient ?? ApiClient(tokenStorage: tokenStorage));

  final TokenStorage _tokenStorage;
  final AuthApi _api;

  Future<AuthUser> restoreSession() async {
    final accessToken = await _tokenStorage.getAccessToken();
    final refreshToken = await _tokenStorage.getRefreshToken();
    if (accessToken == null || refreshToken == null) {
      throw const AuthException('No saved session');
    }

    try {
      return await _api.me();
    } on DioException catch (error) {
      if (error.response?.statusCode != 401) rethrow;
      final result = await _api.refresh(refreshToken);
      await _tokenStorage.saveTokens(
          accessToken: result.accessToken, refreshToken: result.refreshToken);
      return result.user;
    }
  }

  Future<AuthUser> register(
      {required String name,
      required String email,
      required String password}) async {
    final result =
        await _api.register(name: name, email: email, password: password);
    await _save(result);
    return result.user;
  }

  Future<AuthUser> login(
      {required String email, required String password}) async {
    final result = await _api.login(email: email, password: password);
    await _save(result);
    return result.user;
  }

  Future<void> logout() async {
    try {
      await _api.logout();
    } finally {
      await _tokenStorage.clear();
    }
  }

  Future<void> _save(AuthResult result) async {
    if (result.accessToken.isEmpty || result.refreshToken.isEmpty) {
      throw const AuthException(
          'The server returned an invalid authentication response.');
    }
    await _tokenStorage.saveTokens(
        accessToken: result.accessToken, refreshToken: result.refreshToken);
  }
}

class AuthException implements Exception {
  const AuthException(this.message);
  final String message;
  @override
  String toString() => message;
}
