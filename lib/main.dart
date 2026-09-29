import 'package:flutter/material.dart';

import 'app/kanora_app.dart';
import 'core/network/api_client.dart';
import 'core/storage/token_storage.dart';
import 'features/auth/data/auth_repository.dart';
import 'features/auth/state/auth_controller.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  final tokenStorage = TokenStorage();
  final apiClient = ApiClient(tokenStorage: tokenStorage);
  final auth = AuthController(
      AuthRepository(apiClient: apiClient, tokenStorage: tokenStorage));
  await auth.restoreSession();

  runApp(KanoraApp(auth: auth));
}
