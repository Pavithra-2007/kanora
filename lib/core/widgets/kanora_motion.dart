import 'package:flutter/material.dart';

import '../theme/kanora_colors.dart';
import 'kanora_card.dart';

class KanoraFadeIn extends StatefulWidget {
  const KanoraFadeIn(
      {required this.child,
      super.key,
      this.delay = Duration.zero,
      this.duration = const Duration(milliseconds: 420)});

  final Widget child;
  final Duration delay;
  final Duration duration;

  @override
  State<KanoraFadeIn> createState() => _KanoraFadeInState();
}

class _KanoraFadeInState extends State<KanoraFadeIn>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller =
      AnimationController(vsync: this, duration: widget.duration);
  late final Animation<double> _opacity =
      CurvedAnimation(parent: _controller, curve: Curves.easeOutCubic);
  late final Animation<Offset> _slide =
      Tween<Offset>(begin: const Offset(0, .025), end: Offset.zero).animate(
    CurvedAnimation(parent: _controller, curve: Curves.easeOutCubic),
  );

  @override
  void initState() {
    super.initState();
    Future<void>.delayed(widget.delay, () {
      if (mounted) _controller.forward();
    });
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return FadeTransition(
      opacity: _opacity,
      child: SlideTransition(position: _slide, child: widget.child),
    );
  }
}

class KanoraProgressBar extends StatelessWidget {
  const KanoraProgressBar(
      {required this.value,
      super.key,
      this.height = 9,
      this.backgroundColor = KanoraColors.softPeach,
      this.valueColor = KanoraColors.rose});

  final double value;
  final double height;
  final Color backgroundColor;
  final Color valueColor;

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(height),
      child: TweenAnimationBuilder<double>(
        tween: Tween(begin: 0, end: value.clamp(0, 1)),
        duration: const Duration(milliseconds: 650),
        curve: Curves.easeOutCubic,
        builder: (context, animatedValue, _) => LinearProgressIndicator(
          minHeight: height,
          value: animatedValue,
          backgroundColor: backgroundColor,
          valueColor: AlwaysStoppedAnimation(valueColor),
        ),
      ),
    );
  }
}

class KanoraEmptyState extends StatelessWidget {
  const KanoraEmptyState(
      {required this.title,
      required this.message,
      super.key,
      this.icon = Icons.spa_outlined,
      this.action});

  final String title;
  final String message;
  final IconData icon;
  final Widget? action;

  @override
  Widget build(BuildContext context) {
    return KanoraCard(
      child: Center(
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 24, horizontal: 12),
          child: Column(
            children: [
              Container(
                width: 62,
                height: 62,
                decoration: const BoxDecoration(
                    color: KanoraColors.softPeach, shape: BoxShape.circle),
                child: Icon(icon, color: KanoraColors.rose, size: 30),
              ),
              const SizedBox(height: 14),
              Text(title,
                  textAlign: TextAlign.center,
                  style: Theme.of(context).textTheme.titleMedium),
              const SizedBox(height: 6),
              Text(message,
                  textAlign: TextAlign.center,
                  style: Theme.of(context).textTheme.bodyMedium),
              if (action != null) ...[const SizedBox(height: 16), action!],
            ],
          ),
        ),
      ),
    );
  }
}
