import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../features/achievements/presentation/achievements_page.dart';
import '../features/daily/presentation/daily_page.dart';
import '../features/auth/presentation/login_page.dart';
import '../features/auth/presentation/register_page.dart';
import '../features/auth/state/auth_controller.dart';
import '../features/home/presentation/home_page.dart';
import '../features/flashcards/presentation/flashcards_page.dart';
import '../features/matching/presentation/matching_page.dart';
import '../features/listening/presentation/listening_page.dart';
import '../features/writing/presentation/writing_page.dart';
import '../features/lessons/presentation/lessons_page.dart';
import '../features/lessons/presentation/lesson_detail_page.dart';
import '../features/practice/presentation/practice_page.dart';
import '../features/progress/presentation/progress_page.dart';
import '../features/profile/presentation/profile_page.dart';
import '../features/sensei/presentation/sensei_page.dart';

GoRouter createKanoraRouter(AuthController auth) {
  return GoRouter(
    initialLocation: '/home',
    refreshListenable: auth,
    redirect: (context, state) {
      final path = state.uri.path;
      final onAuthPage = path == '/login' || path == '/register';
      if (auth.status == AuthStatus.checking) return null;
      if (!auth.isAuthenticated && !onAuthPage) return '/login';
      if (auth.isAuthenticated && onAuthPage) return '/home';
      return null;
    },
    routes: <RouteBase>[
      GoRoute(
          path: '/login', builder: (context, state) => LoginPage(auth: auth)),
      GoRoute(
          path: '/register',
          builder: (context, state) => RegisterPage(auth: auth)),
      ShellRoute(
        builder: (context, state, child) => KanoraShell(child: child),
        routes: <RouteBase>[
          GoRoute(
              path: '/home', builder: (context, state) => HomePage(auth: auth)),
          GoRoute(
              path: '/daily',
              builder: (context, state) => DailyPage(auth: auth)),
          GoRoute(
              path: '/lessons',
              builder: (context, state) => const LessonsPage()),
          GoRoute(
              path: '/lessons/:lessonId',
              builder: (context, state) => LessonDetailPage(
                  lessonId: state.pathParameters['lessonId']!)),
          GoRoute(
              path: '/practice',
              builder: (context, state) => PracticePage(
                  lessonId: state.uri.queryParameters['lessonId'])),
          GoRoute(
              path: '/flashcards',
              builder: (context, state) => FlashcardsPage(
                  lessonId: state.uri.queryParameters['lessonId'])),
          GoRoute(
              path: '/matching',
              builder: (context, state) => MatchingPage(
                  lessonId: state.uri.queryParameters['lessonId'])),
          GoRoute(
              path: '/listening',
              builder: (context, state) => ListeningPage(
                  lessonId: state.uri.queryParameters['lessonId'])),
          GoRoute(
              path: '/writing',
              builder: (context, state) =>
                  WritingPage(lessonId: state.uri.queryParameters['lessonId'])),
          GoRoute(
              path: '/progress',
              builder: (context, state) => const ProgressPage()),
          GoRoute(
              path: '/sensei', builder: (context, state) => const SenseiPage()),
          GoRoute(
              path: '/profile',
              builder: (context, state) => const ProfilePage()),
          GoRoute(
              path: '/achievements',
              builder: (context, state) => const AchievementsPage()),
        ],
      ),
    ],
  );
}

class KanoraShell extends StatelessWidget {
  const KanoraShell({required this.child, super.key});
  final Widget child;

  static const _paths = <String>[
    '/home',
    '/lessons',
    '/practice',
    '/progress',
    '/sensei',
    '/profile'
  ];

  @override
  Widget build(BuildContext context) {
    final location = GoRouterState.of(context).uri.path;
    final selectedIndex = _paths.indexWhere((path) => location == path);
    return Scaffold(
      body: SafeArea(
        child: AnimatedSwitcher(
          duration: const Duration(milliseconds: 220),
          switchInCurve: Curves.easeOutCubic,
          switchOutCurve: Curves.easeInCubic,
          child: KeyedSubtree(key: ValueKey(location), child: child),
        ),
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: selectedIndex < 0 ? 0 : selectedIndex,
        onDestinationSelected: (index) => context.go(_paths[index]),
        destinations: const [
          NavigationDestination(
              icon: Icon(Icons.home_outlined),
              selectedIcon: Icon(Icons.home),
              label: 'Home'),
          NavigationDestination(
              icon: Icon(Icons.menu_book_outlined),
              selectedIcon: Icon(Icons.menu_book),
              label: 'Learn'),
          NavigationDestination(
              icon: Icon(Icons.bolt_outlined),
              selectedIcon: Icon(Icons.bolt),
              label: 'Practice'),
          NavigationDestination(
              icon: Icon(Icons.insights_outlined),
              selectedIcon: Icon(Icons.insights),
              label: 'Progress'),
          NavigationDestination(
              icon: Icon(Icons.auto_awesome_outlined),
              selectedIcon: Icon(Icons.auto_awesome),
              label: 'Sensei'),
          NavigationDestination(
              icon: Icon(Icons.person_outline),
              selectedIcon: Icon(Icons.person),
              label: 'Profile'),
        ],
      ),
    );
  }
}
