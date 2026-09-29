import 'package:flutter/material.dart';

import '../../../../core/theme/kanora_colors.dart';

class AuthHeader extends StatelessWidget {
  const AuthHeader({required this.title, required this.subtitle, super.key});

  final String title;
  final String subtitle;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          width: 68,
          height: 68,
          decoration: BoxDecoration(
            color: KanoraColors.softPeach,
            borderRadius: BorderRadius.circular(22),
          ),
          child: const Center(
              child: Text('桜',
                  style: TextStyle(fontSize: 34, fontWeight: FontWeight.w800))),
        ),
        const SizedBox(height: 22),
        Text(title, style: Theme.of(context).textTheme.headlineLarge),
        const SizedBox(height: 7),
        Text(subtitle, style: Theme.of(context).textTheme.bodyMedium),
      ],
    );
  }
}
