import 'package:flutter_secure_storage/flutter_secure_storage.dart';

class DailyStore {
  DailyStore({FlutterSecureStorage? storage})
      : _storage = storage ?? const FlutterSecureStorage();
  final FlutterSecureStorage _storage;

  static const _dateKey = 'kanora_daily_date';
  static const _minutesKey = 'kanora_daily_minutes';
  static const _completedKey = 'kanora_daily_completed';

  Future<void> _ensureToday() async {
    final today = _date();
    final saved = await _storage.read(key: _dateKey);
    if (saved != today) {
      await _storage.write(key: _dateKey, value: today);
      await _storage.write(key: _minutesKey, value: '15');
      await _storage.write(key: _completedKey, value: '');
    }
  }

  String _date() {
    final now = DateTime.now();
    return '${now.year}-${now.month.toString().padLeft(2, '0')}-${now.day.toString().padLeft(2, '0')}';
  }

  Future<int> getMinutes() async {
    await _ensureToday();
    return int.tryParse(await _storage.read(key: _minutesKey) ?? '') ?? 15;
  }

  Future<void> setMinutes(int minutes) async {
    await _ensureToday();
    await _storage.write(key: _minutesKey, value: '$minutes');
  }

  Future<Set<String>> getCompleted() async {
    await _ensureToday();
    final value = await _storage.read(key: _completedKey) ?? '';
    return value.isEmpty
        ? <String>{}
        : value.split(',').where((e) => e.isNotEmpty).toSet();
  }

  Future<void> toggleTask(String id) async {
    final completed = await getCompleted();
    if (!completed.add(id)) completed.remove(id);
    await _storage.write(key: _completedKey, value: completed.join(','));
  }
}
