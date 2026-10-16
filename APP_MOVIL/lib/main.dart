import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'theme/app_theme.dart';
import 'screens/login_screen.dart';
import 'services/telemetry_service.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => TelemetryService()),
      ],
      child: const SigfloApp(),
    ),
  );
}

class SigfloApp extends StatelessWidget {
  const SigfloApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'SIGFLO Cabina',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      darkTheme: AppTheme.darkTheme,
      // Se rige por la hora del sistema (RF086)
      themeMode: _getThemeMode(),
      home: const LoginScreen(),
    );
  }

  ThemeMode _getThemeMode() {
    final hour = DateTime.now().hour;
    // RF086: Alto contraste nocturno entre 18:00 y 06:00
    if (hour >= 18 || hour < 6) {
      return ThemeMode.dark;
    }
    return ThemeMode.light;
  }
}
