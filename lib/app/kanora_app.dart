import 'package:flutter/material.dart';

import '../core/theme/kanora_theme.dart';
import '../features/auth/state/auth_controller.dart';
import 'router.dart';

class KanoraApp extends StatefulWidget {
  const KanoraApp({required this.auth, super.key});
  final AuthController auth;

  @override
  State<KanoraApp> createState() => _KanoraAppState();
}

class _KanoraAppState extends State<KanoraApp> {
  late final router = createKanoraRouter(widget.auth);

  @override
  Widget build(BuildContext context) {
    return MaterialApp.router(
      title: 'KANORA',
      debugShowCheckedModeBanner: false,
      theme: KanoraTheme.light,
      routerConfig: router,
    );
  }
}
