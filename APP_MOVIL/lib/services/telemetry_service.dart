import 'dart:async';
import 'dart:math';
import 'package:flutter/foundation.dart';

class TelemetryService extends ChangeNotifier {
  double _speed = 0.0;
  bool _iotConnected = true;
  bool _networkConnected = true;
  bool _isMoving = false;
  Timer? _timer;

  double get speed => _speed;
  bool get iotConnected => _iotConnected;
  bool get networkConnected => _networkConnected;

  void startSimulation() {
    _isMoving = true;
    _timer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (_isMoving) {
        // RF083: Simular recepción de datos a 1Hz
        _speed = 70.0 + Random().nextDouble() * 10 - 5; 
      } else {
        _speed = 0.0;
      }
      
      // Simular pequeñas pérdidas de red esporádicas para RF085
      if (Random().nextDouble() > 0.95) {
        _networkConnected = false;
      } else {
        _networkConnected = true;
      }
      
      notifyListeners();
    });
  }

  void simulateStop() {
    _isMoving = false;
    _speed = 0.0;
    notifyListeners();
  }

  void simulateIotFailure() {
    // RF084: Fallo de IoT
    _iotConnected = false;
    _speed = 0.0;
    notifyListeners();
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }
}
