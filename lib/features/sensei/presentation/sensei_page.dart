import 'package:dio/dio.dart';
import 'package:flutter/material.dart';

import '../../../core/theme/kanora_colors.dart';
import '../../../core/widgets/kanora_card.dart';
import '../data/sensei_api.dart';
import '../models/sensei_models.dart';
import '../services/voice_service.dart';

class SenseiPage extends StatefulWidget {
  const SenseiPage({super.key});

  @override
  State<SenseiPage> createState() => _SenseiPageState();
}

class _SenseiPageState extends State<SenseiPage> {
  final _api = SenseiApi();
  final _controller = TextEditingController();
  final _scrollController = ScrollController();
  final _voice = SakuraVoiceService();

  List<SenseiMessage> _messages = const [];
  SenseiMode _mode = SenseiMode.chat;
  String? _sessionId;
  bool _sending = false;
  bool _isListening = false;
  bool _voiceConversation = false;
  String? _error;

  @override
  void initState() {
    super.initState();
    _voice.initialize();
    _messages = [
      const SenseiMessage(
        id: 'welcome',
        sender: 'ai',
        message:
            'こんにちは！ 🌸\nI\'m Sakura. I can help you learn Japanese step by step. What would you like to practise today?',
        mode: SenseiMode.chat,
      ),
    ];
  }

  @override
  void dispose() {
    _controller.dispose();
    _scrollController.dispose();
    _voice.dispose();
    super.dispose();
  }

  Future<void> _send([String? preset]) async {
    final text = (preset ?? _controller.text).trim();
    if (text.isEmpty || _sending) return;

    _controller.clear();
    setState(() {
      _error = null;
      _sending = true;
      _messages = [
        ..._messages,
        SenseiMessage(
            id: 'local-${DateTime.now().microsecondsSinceEpoch}',
            sender: 'user',
            message: text,
            mode: _mode),
      ];
    });
    _scrollToBottom();

    try {
      final result = await _api.sendMessage(
          message: text, mode: _mode, sessionId: _sessionId);
      if (!mounted) return;
      setState(() {
        _sessionId = result.session.id;
        _messages = [..._messages, result.message];
      });
      if (_voiceConversation) {
        await _voice.speakJapanese(result.message.message);
      }
      _scrollToBottom();
    } on DioException catch (error) {
      if (!mounted) return;
      setState(() => _error = _dioMessage(error));
    } catch (_) {
      if (!mounted) return;
      setState(
          () => _error = 'Sakura could not reply right now. Please try again.');
    } finally {
      if (mounted) setState(() => _sending = false);
    }
  }

  Future<void> _toggleVoice() async {
    if (_isListening) {
      await _voice.stopListening();
      if (mounted) setState(() => _isListening = false);
      return;
    }

    final started = await _voice.startListening(onResult: (text, finalResult) {
      if (!mounted) return;
      setState(() {
        _controller.text = text;
        _controller.selection = TextSelection.collapsed(offset: text.length);
      });
      if (finalResult &&
          _voiceConversation &&
          text.trim().isNotEmpty &&
          !_sending) {
        _send();
      }
    });

    if (!mounted) return;
    setState(() {
      _isListening = started;
      if (!started)
        _error =
            'Microphone or Japanese speech recognition is unavailable on this device.';
    });
  }

  Future<void> _speakMessage(SenseiMessage message) async {
    await _voice.speakJapanese(message.message);
  }

  String _dioMessage(DioException error) {
    final data = error.response?.data;
    if (data is Map && data['message'] is String)
      return data['message'] as String;
    if (error.type == DioExceptionType.connectionError ||
        error.type == DioExceptionType.connectionTimeout) {
      return 'Cannot reach KANORA. Make sure the backend is running.';
    }
    return 'Sakura could not reply. Please try again.';
  }

  void _scrollToBottom() {
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!_scrollController.hasClients) return;
      _scrollController.animateTo(
        _scrollController.position.maxScrollExtent,
        duration: const Duration(milliseconds: 280),
        curve: Curves.easeOut,
      );
    });
  }

  void _newChat() {
    setState(() {
      _sessionId = null;
      _error = null;
      _messages = [
        const SenseiMessage(
          id: 'welcome',
          sender: 'ai',
          message: 'また会えてうれしいです！ 🌸\nWhat shall we learn together?',
          mode: SenseiMode.chat,
        ),
      ];
    });
  }

  Future<void> _showHistory() async {
    try {
      final sessions = await _api.fetchSessions();
      if (!mounted) return;
      await showModalBottomSheet<void>(
        context: context,
        showDragHandle: true,
        backgroundColor: KanoraColors.background,
        builder: (sheetContext) => _HistorySheet(
          sessions: sessions,
          onSelected: (session) async {
            Navigator.of(sheetContext).pop();
            await _loadSession(session.id);
          },
        ),
      );
    } on DioException catch (error) {
      if (mounted) setState(() => _error = _dioMessage(error));
    } catch (_) {
      if (mounted)
        setState(() => _error = 'Could not load Sakura chat history.');
    }
  }

  Future<void> _loadSession(String id) async {
    setState(() => _sending = true);
    try {
      final detail = await _api.fetchSession(id);
      if (!mounted) return;
      setState(() {
        _sessionId = detail.session.id;
        _messages = detail.messages.isEmpty ? _messages : detail.messages;
        _error = null;
      });
      _scrollToBottom();
    } on DioException catch (error) {
      if (mounted) setState(() => _error = _dioMessage(error));
    } catch (_) {
      if (mounted) setState(() => _error = 'Could not open that conversation.');
    } finally {
      if (mounted) setState(() => _sending = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 18, 20, 8),
          child: Row(
            children: [
              Expanded(
                child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('Sakura 🌸',
                          style: Theme.of(context).textTheme.headlineMedium),
                      Text('Your personal Japanese learning partner',
                          style: Theme.of(context).textTheme.bodyMedium),
                    ]),
              ),
              IconButton(
                  tooltip: 'Chat history',
                  onPressed: _showHistory,
                  icon: const Icon(Icons.history_rounded)),
              IconButton(
                  tooltip: 'New chat',
                  onPressed: _newChat,
                  icon: const Icon(Icons.add_comment_outlined)),
            ],
          ),
        ),
        _ModeSelector(
            mode: _mode, onChanged: (value) => setState(() => _mode = value)),
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 2, 20, 6),
          child: Row(
            children: [
              FilterChip(
                avatar: Icon(
                    _voiceConversation
                        ? Icons.graphic_eq_rounded
                        : Icons.mic_none_rounded,
                    size: 18),
                label: Text(_voiceConversation
                    ? 'Voice conversation on'
                    : 'Voice conversation'),
                selected: _voiceConversation,
                onSelected: (value) =>
                    setState(() => _voiceConversation = value),
              ),
              const Spacer(),
              if (_isListening)
                const Text('Listening… 日本語',
                    style: TextStyle(fontWeight: FontWeight.w700)),
            ],
          ),
        ),
        if (_error != null)
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 4, 20, 4),
            child: Container(
              width: double.infinity,
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                  color: KanoraColors.softPeach,
                  borderRadius: BorderRadius.circular(14)),
              child: Row(children: [
                const Icon(Icons.info_outline, size: 18),
                const SizedBox(width: 8),
                Expanded(child: Text(_error!))
              ]),
            ),
          ),
        Expanded(
          child: ListView.builder(
            controller: _scrollController,
            padding: const EdgeInsets.fromLTRB(20, 8, 20, 12),
            itemCount: _messages.length + (_sending ? 1 : 0),
            itemBuilder: (context, index) {
              if (index == _messages.length) return const _TypingBubble();
              return _MessageBubble(
                  message: _messages[index], onSpeak: _speakMessage);
            },
          ),
        ),
        _QuickPrompts(onPressed: _send),
        _Composer(
            controller: _controller,
            hint: _mode.promptHint,
            enabled: !_sending,
            listening: _isListening,
            onVoice: _toggleVoice,
            onSend: _send),
      ],
    );
  }
}

class _ModeSelector extends StatelessWidget {
  const _ModeSelector({required this.mode, required this.onChanged});
  final SenseiMode mode;
  final ValueChanged<SenseiMode> onChanged;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: 48,
      child: ListView.separated(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 5),
        scrollDirection: Axis.horizontal,
        itemCount: SenseiMode.values.length,
        separatorBuilder: (_, __) => const SizedBox(width: 7),
        itemBuilder: (_, index) {
          final item = SenseiMode.values[index];
          return ChoiceChip(
              label: Text(item.label),
              selected: item == mode,
              onSelected: (_) => onChanged(item));
        },
      ),
    );
  }
}

class _MessageBubble extends StatelessWidget {
  const _MessageBubble({required this.message, required this.onSpeak});
  final SenseiMessage message;
  final Future<void> Function(SenseiMessage message) onSpeak;

  @override
  Widget build(BuildContext context) {
    final isUser = !message.isAi;
    return Align(
      alignment: isUser ? Alignment.centerRight : Alignment.centerLeft,
      child: Container(
        constraints: const BoxConstraints(maxWidth: 360),
        margin: const EdgeInsets.only(bottom: 10),
        padding: const EdgeInsets.symmetric(horizontal: 15, vertical: 12),
        decoration: BoxDecoration(
          color: isUser ? KanoraColors.softPeach : KanoraColors.surface,
          borderRadius: BorderRadius.only(
            topLeft: const Radius.circular(18),
            topRight: const Radius.circular(18),
            bottomLeft: Radius.circular(isUser ? 18 : 5),
            bottomRight: Radius.circular(isUser ? 5 : 18),
          ),
          border: Border.all(color: KanoraColors.border),
        ),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          if (message.isAi) ...[
            const Text('Sakura 🌸',
                style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                    color: KanoraColors.rose)),
            const SizedBox(height: 4),
          ],
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                  child: SelectableText(message.message,
                      style: const TextStyle(height: 1.45))),
              if (message.isAi)
                IconButton(
                  tooltip: 'Hear Sakura',
                  visualDensity: VisualDensity.compact,
                  onPressed: () => onSpeak(message),
                  icon: const Icon(Icons.volume_up_outlined, size: 19),
                ),
            ],
          ),
        ]),
      ),
    );
  }
}

class _TypingBubble extends StatelessWidget {
  const _TypingBubble();
  @override
  Widget build(BuildContext context) => const Align(
      alignment: Alignment.centerLeft,
      child: Padding(
          padding: EdgeInsets.fromLTRB(8, 0, 0, 12),
          child: Text('Sakura is thinking… 🌸')));
}

class _QuickPrompts extends StatelessWidget {
  const _QuickPrompts({required this.onPressed});
  final Future<void> Function(String) onPressed;

  @override
  Widget build(BuildContext context) {
    const prompts = [
      'Teach me a greeting',
      'Let’s practise N5',
      'What does ありがとう mean?'
    ];
    return SizedBox(
      height: 42,
      child: ListView.separated(
        padding: const EdgeInsets.symmetric(horizontal: 20),
        scrollDirection: Axis.horizontal,
        itemCount: prompts.length,
        separatorBuilder: (_, __) => const SizedBox(width: 7),
        itemBuilder: (_, index) => ActionChip(
            label: Text(prompts[index]),
            onPressed: () {
              onPressed(prompts[index]);
            }),
      ),
    );
  }
}

class _Composer extends StatelessWidget {
  const _Composer({
    required this.controller,
    required this.hint,
    required this.enabled,
    required this.listening,
    required this.onVoice,
    required this.onSend,
  });
  final TextEditingController controller;
  final String hint;
  final bool enabled;
  final bool listening;
  final VoidCallback onVoice;
  final Future<void> Function() onSend;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 7, 16, 14),
      child: SafeArea(
        top: false,
        child: Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
          Expanded(
            child: TextField(
              controller: controller,
              enabled: enabled,
              minLines: 1,
              maxLines: 4,
              textInputAction: TextInputAction.newline,
              decoration: InputDecoration(
                hintText: hint,
                prefixIcon: const Icon(Icons.auto_awesome_rounded),
                border:
                    OutlineInputBorder(borderRadius: BorderRadius.circular(22)),
              ),
              onSubmitted: (_) => onSend(),
            ),
          ),
          const SizedBox(width: 6),
          IconButton.filledTonal(
            tooltip: listening ? 'Stop listening' : 'Speak to Sakura',
            onPressed: enabled ? onVoice : null,
            icon: Icon(listening ? Icons.stop_rounded : Icons.mic_rounded),
          ),
          const SizedBox(width: 2),
          IconButton.filled(
            tooltip: 'Send',
            onPressed: enabled
                ? () {
                    onSend();
                  }
                : null,
            icon: const Icon(Icons.arrow_upward_rounded),
          ),
        ]),
      ),
    );
  }
}

class _HistorySheet extends StatelessWidget {
  const _HistorySheet({required this.sessions, required this.onSelected});
  final List<SenseiSession> sessions;
  final ValueChanged<SenseiSession> onSelected;

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: Padding(
        padding: const EdgeInsets.fromLTRB(20, 4, 20, 20),
        child: sessions.isEmpty
            ? const SizedBox(
                height: 180,
                child: Center(child: Text('No Sakura conversations yet.')))
            : ListView.separated(
                shrinkWrap: true,
                itemCount: sessions.length,
                separatorBuilder: (_, __) => const Divider(height: 1),
                itemBuilder: (_, index) {
                  final session = sessions[index];
                  return ListTile(
                      leading: const CircleAvatar(
                          backgroundColor: KanoraColors.softLavender,
                          child: Text('🌸')),
                      title: Text(session.title,
                          maxLines: 1, overflow: TextOverflow.ellipsis),
                      subtitle: Text(_dateLabel(session.lastMessageAt)),
                      onTap: () => onSelected(session));
                },
              ),
      ),
    );
  }

  String _dateLabel(DateTime? date) {
    if (date == null) return 'Conversation';
    final local = date.toLocal();
    return '${local.day}/${local.month}/${local.year}';
  }
}
