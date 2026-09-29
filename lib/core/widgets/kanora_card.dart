import 'package:flutter/material.dart';

class KanoraCard extends StatelessWidget {
  const KanoraCard(
      {required this.child,
      super.key,
      this.padding = const EdgeInsets.all(18),
      this.onTap});

  final Widget child;
  final EdgeInsetsGeometry padding;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final card = Card(child: Padding(padding: padding, child: child));
    return onTap == null
        ? card
        : InkWell(
            borderRadius: BorderRadius.circular(22), onTap: onTap, child: card);
  }
}
