import 'package:dio/dio.dart';

import '../../../core/constants/api_constants.dart';
import '../../../core/network/api_client.dart';
import '../models/auth_user.dart';

class AuthApi {
  AuthApi(this._client);

  final ApiClient _client;

  Future<AuthResult> register(
      {required String name,
      required String email,
      required String password}) async {
    final response = await _client.dio.post(
      ApiConstants.register,
      data: {'name': name.trim(), 'email': email.trim(), 'password': password},
    );
    return AuthResult.fromJson(_data(response));
  }

  Future<AuthResult> login(
      {required String email, required String password}) async {
    final response = await _client.dio.post(
      ApiConstants.login,
      data: {'email': email.trim(), 'password': password},
    );
    return AuthResult.fromJson(_data(response));
  }

  Future<AuthUser> me() async {
    final response = await _client.dio.get(ApiConstants.me);
    final data = _data(response);
    return AuthUser.fromJson(
        Map<String, dynamic>.from(data['user'] as Map? ?? const {}));
  }

  Future<AuthResult> refresh(String refreshToken) async {
    final response = await _client.dio
        .post(ApiConstants.refresh, data: {'refreshToken': refreshToken});
    return AuthResult.fromJson(_data(response));
  }

  Future<void> logout() async {
    await _client.dio.post(ApiConstants.logout);
  }

  Map<String, dynamic> _data(Response<dynamic> response) {
    final body = Map<String, dynamic>.from(response.data as Map);
    return Map<String, dynamic>.from(body['data'] as Map? ?? const {});
  }
}
