import 'package:flutter/material.dart';

import 'kanora_colors.dart';

class KanoraTheme {
  KanoraTheme._();

  static ThemeData get light {
    final scheme = ColorScheme.fromSeed(
      seedColor: KanoraColors.peach,
      brightness: Brightness.light,
      surface: KanoraColors.background,
    );

    return ThemeData(
      useMaterial3: true,
      colorScheme: scheme.copyWith(
        primary: KanoraColors.rose,
        secondary: KanoraColors.green,
        surface: KanoraColors.surface,
      ),
      scaffoldBackgroundColor: KanoraColors.background,
      fontFamily: 'sans',
      textTheme: const TextTheme(
        headlineLarge: TextStyle(
            fontSize: 30, fontWeight: FontWeight.w800, color: KanoraColors.ink),
        headlineMedium: TextStyle(
            fontSize: 24, fontWeight: FontWeight.w800, color: KanoraColors.ink),
        titleLarge: TextStyle(
            fontSize: 20, fontWeight: FontWeight.w700, color: KanoraColors.ink),
        titleMedium: TextStyle(
            fontSize: 16, fontWeight: FontWeight.w700, color: KanoraColors.ink),
        bodyLarge:
            TextStyle(fontSize: 16, height: 1.5, color: KanoraColors.ink),
        bodyMedium:
            TextStyle(fontSize: 14, height: 1.45, color: KanoraColors.mutedInk),
      ),
      appBarTheme: const AppBarTheme(
        backgroundColor: KanoraColors.background,
        foregroundColor: KanoraColors.ink,
        elevation: 0,
        centerTitle: false,
      ),
      cardTheme: CardThemeData(
        color: KanoraColors.surface,
        elevation: 0,
        margin: EdgeInsets.zero,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(22)),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: KanoraColors.surface,
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(16),
          borderSide: const BorderSide(color: KanoraColors.border),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(16),
          borderSide: const BorderSide(color: KanoraColors.border),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(16),
          borderSide: const BorderSide(color: KanoraColors.rose, width: 1.5),
        ),
        contentPadding:
            const EdgeInsets.symmetric(horizontal: 16, vertical: 15),
      ),
      navigationBarTheme: const NavigationBarThemeData(
        backgroundColor: KanoraColors.surface,
        indicatorColor: KanoraColors.softPeach,
        labelTextStyle: WidgetStatePropertyAll(
            TextStyle(fontSize: 11, fontWeight: FontWeight.w600)),
      ),
      dividerTheme:
          const DividerThemeData(color: KanoraColors.border, space: 1),
      chipTheme: ChipThemeData(
        backgroundColor: KanoraColors.softPeach,
        selectedColor: KanoraColors.rose,
        labelStyle: const TextStyle(
            fontSize: 12, fontWeight: FontWeight.w700, color: KanoraColors.ink),
        side: const BorderSide(color: KanoraColors.border),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
      ),
      snackBarTheme: SnackBarThemeData(
        behavior: SnackBarBehavior.floating,
        backgroundColor: KanoraColors.ink,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
        contentTextStyle: const TextStyle(fontWeight: FontWeight.w600),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: KanoraColors.rose,
          foregroundColor: Colors.white,
          minimumSize: const Size.fromHeight(52),
          shape:
              RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
          textStyle: const TextStyle(fontWeight: FontWeight.w700, fontSize: 15),
        ),
      ),
    );
  }
}
