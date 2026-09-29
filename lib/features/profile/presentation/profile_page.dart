import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../../core/widgets/kanora_card.dart';
import '../../../core/widgets/kanora_page.dart';

class ProfilePage extends StatelessWidget {
  const ProfilePage({super.key});

  @override
  Widget build(BuildContext context) {
    return KanoraPage(
      title: 'Profile',
      subtitle: 'Your KANORA space.',
      child: Column(children: [
        KanoraCard(
            child: Row(children: [
          const CircleAvatar(
              radius: 32, child: Icon(Icons.person_outline, size: 30)),
          const SizedBox(width: 16),
          const Expanded(
              child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                Text('KANORA Learner',
                    style:
                        TextStyle(fontSize: 17, fontWeight: FontWeight.w800)),
                SizedBox(height: 4),
                Text('Japanese learner • N5 journey')
              ])),
          IconButton(onPressed: null, icon: Icon(Icons.edit_outlined)),
        ])),
        const SizedBox(height: 12),
        KanoraCard(
            child: Column(children: [
          ListTile(
              leading: Icon(Icons.settings_outlined),
              title: Text('Settings'),
              trailing: Icon(Icons.chevron_right_rounded)),
          Divider(height: 1),
          ListTile(
              onTap: () => context.push('/achievements'),
              leading: const Icon(Icons.emoji_events_outlined),
              title: const Text('Achievements'),
              trailing: const Icon(Icons.chevron_right_rounded)),
          Divider(height: 1),
          ListTile(
              leading: Icon(Icons.help_outline),
              title: Text('Help & feedback'),
              trailing: Icon(Icons.chevron_right_rounded)),
        ])),
      ]),
    );
  }
}
