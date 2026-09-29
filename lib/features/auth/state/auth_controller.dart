import 'package:dio/dio.dart';
import 'package:flutter/foundation.dart';

import '../data/auth_repository.dart';
import '../models/auth_user.dart';

enum AuthStatus { checking, authenticated, unauthenticated, loading }

class AuthController extends ChangeNotifier {
  AuthController(this._repository);

  final AuthRepository _repository;

  AuthStatus status = AuthStatus.checking;
  AuthUser? user;
  String? errorMessage;

  bool get isAuthenticated =>
      status == AuthStatus.authenticated && user != null;

  Future<void> restoreSession() async {
    status = AuthStatus.checking;
    errorMessage = null;
    notifyListeners();
    try {
      user = await _repository.restoreSession();
      status = AuthStatus.authenticated;
    } catch (_) {
      user = null;
      status = AuthStatus.unauthenticated;
    }
    notifyListeners();
  }

  Future<bool> login({required String email, required String password}) async {
    return _run(() => _repository.login(email: email, password: password));
  }

  Future<bool> register(
      {required String name,
      required String email,
      required String password}) async {
    return _run(() =>
        _repository.register(name: name, email: email, password: password));
  }

  Future<void> logout() async {
    try {
      await _repository.logout();
    } finally {
      user = null;
      status = AuthStatus.unauthenticated;
      errorMessage = null;
      notifyListeners();
    }
  }

  Future<bool> _run(Future<AuthUser> Function() action) async {
    status = AuthStatus.loading;
    errorMessage = null;
    notifyListeners();
    try {
      user = await action();
      status = AuthStatus.authenticated;
      notifyListeners();
      return true;
    } catch (error) {
      status = AuthStatus.unauthenticated;
      errorMessage = _friendlyMessage(error);
      notifyListeners();
      return false;
    }
  }

  String _friendlyMessage(Object error) {
    if (error is DioException) {
      final body = error.response?.data;
      if (body is Map && body['message'] is String)
        return body['message'] as String;
      if (error.type == DioExceptionType.connectionTimeout ||
          error.type == DioExceptionType.receiveTimeout) {
        return 'KANORA took too long to respond. Please try again.';
      }
      if (error.type == DioExceptionType.connectionError) {
        return 'Unable to connect to KANORA. Check your backend and internet connection.';
      }
    }
    if (error is AuthException) return error.message;
    return 'Something went wrong. Please try again.';
  }
}
