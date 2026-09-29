enum SenseiMode { chat, correct, translate, grammar, practice }

extension SenseiModeX on SenseiMode {
  String get apiValue => name;

  String get label => switch (this) {
        SenseiMode.chat => 'Chat',
        SenseiMode.correct => 'Correct',
        SenseiMode.translate => 'Translate',
        SenseiMode.grammar => 'Grammar',
        SenseiMode.practice => 'Practice',
      };

  String get promptHint => switch (this) {
        SenseiMode.chat => 'Talk with Sakura in Japanese or English…',
        SenseiMode.correct => 'Send Japanese and Sakura will correct it…',
        SenseiMode.translate => 'Type a word or sentence to translate…',
        SenseiMode.grammar => 'Ask Sakura to explain a grammar point…',
        SenseiMode.practice => 'Ask Sakura for a quick N5 practice question…',
      };
}

SenseiMode senseiModeFromString(String? value) {
  return SenseiMode.values.firstWhere((mode) => mode.apiValue == value,
      orElse: () => SenseiMode.chat);
}

class SenseiMessage {
  const SenseiMessage({
    required this.id,
    required this.sender,
    required this.message,
    required this.mode,
    this.createdAt,
  });

  final String id;
  final String sender;
  final String message;
  final SenseiMode mode;
  final DateTime? createdAt;

  bool get isAi => sender == 'ai';

  factory SenseiMessage.fromJson(Map<String, dynamic> json) {
    return SenseiMessage(
      id: '${json['id'] ?? json['_id'] ?? ''}',
      sender: '${json['sender'] ?? 'ai'}',
      message: '${json['message'] ?? ''}',
      mode: senseiModeFromString(json['mode']?.toString()),
      createdAt: DateTime.tryParse('${json['createdAt'] ?? ''}'),
    );
  }
}

class SenseiSession {
  const SenseiSession(
      {required this.id, required this.title, this.lastMessageAt});

  final String id;
  final String title;
  final DateTime? lastMessageAt;

  factory SenseiSession.fromJson(Map<String, dynamic> json) {
    return SenseiSession(
      id: '${json['id'] ?? json['_id'] ?? ''}',
      title: '${json['title'] ?? 'Sakura Chat'}',
      lastMessageAt: DateTime.tryParse(
          '${json['lastMessageAt'] ?? json['updatedAt'] ?? ''}'),
    );
  }
}

class SenseiChatResult {
  const SenseiChatResult({required this.session, required this.message});

  final SenseiSession session;
  final SenseiMessage message;

  factory SenseiChatResult.fromJson(Map<String, dynamic> json) {
    return SenseiChatResult(
      session: SenseiSession.fromJson(
          Map<String, dynamic>.from(json['session'] as Map? ?? const {})),
      message: SenseiMessage.fromJson(
          Map<String, dynamic>.from(json['message'] as Map? ?? const {})),
    );
  }
}
