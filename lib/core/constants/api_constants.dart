class ApiConstants {
  ApiConstants._();

  static const androidBaseUrl = 'http://10.0.2.2:5000/api';
  static const localBaseUrl = 'http://localhost:5000/api';
  // Override for release builds with: --dart-define=KANORA_API_BASE_URL=https://.../api
  static const baseUrl = String.fromEnvironment(
    'KANORA_API_BASE_URL',
    defaultValue: androidBaseUrl,
  );

  static const register = '/auth/register';
  static const login = '/auth/login';
  static const me = '/auth/me';
  static const refresh = '/auth/refresh';
  static const logout = '/auth/logout';

  static const lessons = '/lessons';
  static const progress = '/progress';
  static const progressStats = '/progress/stats';

  static const senseiChat = '/sensei/chat';
  static const senseiSessions = '/sensei/sessions';
  static String senseiSession(String sessionId) =>
      '/sensei/sessions/$sessionId';
}
