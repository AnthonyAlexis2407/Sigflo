import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../services/telemetry_service.dart';
import 'widgets/parada_modal.dart';
import 'dart:math';

class CabinaScreen extends StatefulWidget {
  final Map<String, dynamic> asignacion;
  
  const CabinaScreen({super.key, required this.asignacion});

  @override
  State<CabinaScreen> createState() => _CabinaScreenState();
}

class _CabinaScreenState extends State<CabinaScreen> {

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<TelemetryService>().startSimulation();
    });
  }

  void _triggerAlertaParadaNoPlanificada() {
    context.read<TelemetryService>().simulateStop();
    
    showDialog(
      context: context,
      barrierDismissible: false,
      builder: (ctx) => WillPopScope(
        onWillPop: () async {
          ScaffoldMessenger.of(ctx).showSnackBar(
            const SnackBar(content: Text('Debe registrar la justificación de la detención antes de continuar')),
          );
          return false;
        },
        child: const ParadaModal(paradaId: 'EVT-PAR-8923'),
      )
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.black,
      body: SafeArea(
        child: Consumer<TelemetryService>(
          builder: (context, telemetry, child) {
            final double speed = telemetry.iotConnected ? telemetry.speed : 0.0;
            final bool isSpeeding = speed > 90;
            final Color primaryColor = isSpeeding ? Colors.red : const Color(0xFFFF9800);
            
            return Padding(
              padding: const EdgeInsets.symmetric(horizontal: 20.0),
              child: Column(
                children: [
                  const SizedBox(height: 16),
                  
                  // Header
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text('D4F - 302', style: TextStyle(color: primaryColor, fontSize: 24, fontWeight: FontWeight.bold)),
                          Text('Lima → Huancayo · km 88', style: TextStyle(color: primaryColor, fontSize: 13)),
                        ],
                      ),
                      Container(
                        width: 48,
                        height: 48,
                        decoration: BoxDecoration(
                          color: const Color(0xFF141414),
                          borderRadius: BorderRadius.circular(12),
                          border: Border.all(color: const Color(0xFF2C2C2C)),
                        ),
                        child: Icon(Icons.dark_mode, color: primaryColor),
                      ),
                    ],
                  ),
                  
                  const SizedBox(height: 24),
                  
                  // Cards de estado
                  Row(
                    children: [
                      Expanded(
                        child: Container(
                          padding: const EdgeInsets.all(12),
                          decoration: BoxDecoration(
                            color: const Color(0xFF141414),
                            borderRadius: BorderRadius.circular(12),
                            border: Border.all(color: const Color(0xFF2C2C2C)),
                          ),
                          child: Row(
                            children: [
                              Icon(Icons.memory, color: primaryColor, size: 24),
                              const SizedBox(width: 8),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(telemetry.iotConnected ? 'Sensor IoT: OK' : 'Fallo IoT', style: TextStyle(color: primaryColor, fontSize: 13, fontWeight: FontWeight.bold)),
                                    Text('OBD-II y GPS', style: TextStyle(color: primaryColor.withOpacity(0.7), fontSize: 11)),
                                  ],
                                ),
                              )
                            ],
                          ),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Container(
                          padding: const EdgeInsets.all(12),
                          decoration: BoxDecoration(
                            color: const Color(0xFF141414),
                            borderRadius: BorderRadius.circular(12),
                            border: Border.all(color: const Color(0xFF2C2C2C)),
                          ),
                          child: Row(
                            children: [
                              Icon(Icons.signal_cellular_alt, color: primaryColor, size: 24),
                              const SizedBox(width: 8),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(telemetry.networkConnected ? 'En línea (4G)' : 'Offline', style: TextStyle(color: primaryColor, fontSize: 13, fontWeight: FontWeight.bold)),
                                    Text('Sincronizado', style: TextStyle(color: primaryColor.withOpacity(0.7), fontSize: 11)),
                                  ],
                                ),
                              )
                            ],
                          ),
                        ),
                      ),
                    ],
                  ),
                  
                  const SizedBox(height: 48),
                  
                  // Velocímetro (Aproximación del arco con CustomPaint)
                  SizedBox(
                    width: 280,
                    height: 280,
                    child: Stack(
                      alignment: Alignment.center,
                      children: [
                        CustomPaint(
                          size: const Size(280, 280),
                          painter: SpeedometerPainter(speed: speed, color: primaryColor),
                        ),
                        Column(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            Text(
                              speed.toInt().toString(),
                              style: TextStyle(
                                fontSize: 96,
                                fontWeight: FontWeight.w900,
                                color: primaryColor,
                                height: 1.0,
                              ),
                            ),
                            Text(
                              'km/h',
                              style: TextStyle(
                                fontSize: 18,
                                fontWeight: FontWeight.bold,
                                color: primaryColor,
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                  
                  const SizedBox(height: 24),
                  
                  // Pill límite de velocidad
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 8),
                    decoration: BoxDecoration(
                      color: Colors.black,
                      borderRadius: BorderRadius.circular(24),
                      border: Border.all(color: primaryColor, width: 1.5),
                    ),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Container(
                          width: 24,
                          height: 24,
                          decoration: BoxDecoration(
                            shape: BoxShape.circle,
                            border: Border.all(color: primaryColor, width: 2),
                          ),
                          alignment: Alignment.center,
                          child: Text('90', style: TextStyle(color: primaryColor, fontSize: 10, fontWeight: FontWeight.bold)),
                        ),
                        const SizedBox(width: 8),
                        Text('Límite de vía 90 km/h', style: TextStyle(color: primaryColor, fontWeight: FontWeight.bold, fontSize: 14)),
                      ],
                    ),
                  ),
                  
                  const SizedBox(height: 32),
                  
                  // Bottom cards
                  Row(
                    children: [
                      Expanded(
                        child: Container(
                          padding: const EdgeInsets.all(16),
                          decoration: BoxDecoration(
                            color: const Color(0xFF141414),
                            borderRadius: BorderRadius.circular(12),
                            border: Border.all(color: const Color(0xFF2C2C2C)),
                          ),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                children: [
                                  Icon(Icons.speed, color: primaryColor, size: 16),
                                  const SizedBox(width: 6),
                                  Text('Motor', style: TextStyle(color: primaryColor.withOpacity(0.8), fontSize: 13)),
                                ],
                              ),
                              const SizedBox(height: 8),
                              RichText(
                                text: TextSpan(
                                  children: [
                                    TextSpan(text: '1 820 ', style: TextStyle(color: primaryColor, fontSize: 24, fontWeight: FontWeight.bold)),
                                    TextSpan(text: 'RPM', style: TextStyle(color: primaryColor, fontSize: 12, fontWeight: FontWeight.bold)),
                                  ],
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Container(
                          padding: const EdgeInsets.all(16),
                          decoration: BoxDecoration(
                            color: const Color(0xFF141414),
                            borderRadius: BorderRadius.circular(12),
                            border: Border.all(color: const Color(0xFF2C2C2C)),
                          ),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                children: [
                                  Icon(Icons.thermostat, color: primaryColor, size: 16),
                                  const SizedBox(width: 6),
                                  Text('Refrigerante', style: TextStyle(color: primaryColor.withOpacity(0.8), fontSize: 13)),
                                ],
                              ),
                              const SizedBox(height: 8),
                              RichText(
                                text: TextSpan(
                                  children: [
                                    TextSpan(text: '91 ', style: TextStyle(color: primaryColor, fontSize: 24, fontWeight: FontWeight.bold)),
                                    TextSpan(text: '°C', style: TextStyle(color: primaryColor, fontSize: 12, fontWeight: FontWeight.bold)),
                                  ],
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                    ],
                  ),
                  
                  const Spacer(),
                  
                  // Reportar falla
                  SizedBox(
                    width: double.infinity,
                    height: 56,
                    child: OutlinedButton.icon(
                      onPressed: speed > 5 ? null : _triggerAlertaParadaNoPlanificada, // Botones bloqueados en marcha
                      icon: const Icon(Icons.build, color: Color(0xFFE53935)),
                      label: const Text('Reportar falla / solicitar auxilio', style: TextStyle(color: Color(0xFFE53935), fontSize: 16, fontWeight: FontWeight.bold)),
                      style: OutlinedButton.styleFrom(
                        side: const BorderSide(color: Color(0xFFE53935), width: 1.5),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                        backgroundColor: Colors.transparent,
                      ),
                    ),
                  ),
                  const SizedBox(height: 24),
                ],
              ),
            );
          },
        ),
      ),
    );
  }
}

class SpeedometerPainter extends CustomPainter {
  final double speed;
  final Color color;
  
  SpeedometerPainter({required this.speed, required this.color});
  
  @override
  void paint(Canvas canvas, Size size) {
    final Rect rect = Rect.fromLTWH(0, 0, size.width, size.height);
    
    // Track de fondo (oscuro)
    final Paint backgroundPaint = Paint()
      ..color = const Color(0xFF2C2C2C)
      ..strokeWidth = 20
      ..strokeCap = StrokeCap.round
      ..style = PaintingStyle.stroke;
      
    // Track de progreso (primario)
    final Paint progressPaint = Paint()
      ..color = color
      ..strokeWidth = 20
      ..strokeCap = StrokeCap.round
      ..style = PaintingStyle.stroke;

    final Paint needlePaint = Paint()
      ..color = color
      ..strokeWidth = 4
      ..strokeCap = StrokeCap.round
      ..style = PaintingStyle.stroke;
      
    const double startAngle = 3 * pi / 4;
    const double sweepAngle = 3 * pi / 2;
    
    // Dibujar fondo oscuro
    canvas.drawArc(rect, startAngle, sweepAngle, false, backgroundPaint);
    
    // Mapear velocidad 0-120 a angulo
    final double normalizedSpeed = (speed.clamp(0.0, 120.0)) / 120.0;
    final double progressAngle = sweepAngle * normalizedSpeed;
    
    // Dibujar progreso
    canvas.drawArc(rect, startAngle, progressAngle, false, progressPaint);

    // Dibujar indicador separador sutil (tick del limite)
    final double limitAngle = startAngle + (sweepAngle * (90.0 / 120.0));
    final double centerX = size.width / 2;
    final double centerY = size.height / 2;
    final double radius = size.width / 2;
    
    final x1 = centerX + (radius - 15) * cos(limitAngle);
    final y1 = centerY + (radius - 15) * sin(limitAngle);
    final x2 = centerX + (radius + 15) * cos(limitAngle);
    final y2 = centerY + (radius + 15) * sin(limitAngle);
    
    canvas.drawLine(Offset(x1, y1), Offset(x2, y2), needlePaint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => true;
}
