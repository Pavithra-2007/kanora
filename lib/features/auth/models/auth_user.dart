class AuthUser {
  const AuthUser({
    required this.id,
    required this.name,
    required this.email,
    this.avatarUrl = '',
    this.currentLevel = 'N5',
    this.xp = 0,
    this.streakCount = 0,
  });

  final String id;
  final String name;
  final String email;
  final String avatarUrl;
  final String currentLevel;
  final int xp;
  final int streakCount;

  factory AuthUser.fromJson(Map<String, dynamic> json) {
    return AuthUser(
      id: '${json['id'] ?? json['_id'] ?? ''}',
      name: '${json['name'] ?? ''}',
      email: '${json['email'] ?? ''}',
      avatarUrl: '${json['avatarUrl'] ?? ''}',
      currentLevel: '${json['currentLevel'] ?? 'N5'}',
      xp: (json['xp'] as num?)?.toInt() ?? 0,
      streakCount: (json['streakCount'] as num?)?.toInt() ?? 0,
    );
  }
}

class AuthResult {
  const AuthResult(
      {required this.user,
      required this.accessToken,
      required this.refreshToken});

  final AuthUser user;
  final String accessToken;
  final String refreshToken;

  factory AuthResult.fromJson(Map<String, dynamic> json) {
    return AuthResult(
      user: AuthUser.fromJson(
          Map<String, dynamic>.from(json['user'] as Map? ?? const {})),
      accessToken: '${json['accessToken'] ?? ''}',
      refreshToken: '${json['refreshToken'] ?? ''}',
    );
  }
}
