import 'package:flutter/material.dart';
import '../services/api_service.dart';
import 'cabina_screen.dart';

class AsignacionesScreen extends StatefulWidget {
  const AsignacionesScreen({super.key});

  @override
  State<AsignacionesScreen> createState() => _AsignacionesScreenState();
}

class _AsignacionesScreenState extends State<AsignacionesScreen> {
  bool _isLoading = true;
  List<Map<String, dynamic>> _asignaciones = [];
  String _rolSeleccionado = 'Titular';
  String _unidadSeleccionada = 'D4F-302'; // Default based on mockup
  final TextEditingController _odoController = TextEditingController(text: '356 848');

  @override
  void initState() {
    super.initState();
    _loadAsignaciones();
  }

  void _loadAsignaciones() async {
    final api = ApiService();
    final data = await api.getAsignaciones();
    setState(() {
      _asignaciones = data; // En mockup es estático pero lo mantenemos para lógica
      _isLoading = false;
    });
  }

  void _iniciarConduccion() {
    Navigator.pushReplacement(
      context,
      MaterialPageRoute(builder: (_) => const CabinaScreen(asignacion: {'placa': 'D4F-302', 'ruta': 'Lima -> Huancayo'})),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF1E2329),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 20.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const SizedBox(height: 24),
              Text('Buen día, Mario Rojas · Lic. A-IIIC', style: TextStyle(color: Colors.grey.shade400, fontSize: 13)),
              const SizedBox(height: 8),
              const Text('Seleccione su unidad', style: TextStyle(color: Colors.white, fontSize: 24, fontWeight: FontWeight.bold)),
              
              const SizedBox(height: 24),
              
              // Tarjeta 1
              GestureDetector(
                onTap: () => setState(() => _unidadSeleccionada = 'D4F-302'),
                child: Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: _unidadSeleccionada == 'D4F-302' ? const Color(0xFF141C27) : const Color(0xFF23282F),
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(
                      color: _unidadSeleccionada == 'D4F-302' ? const Color(0xFF4285F4) : const Color(0xFF323842),
                      width: 1.5,
                    ),
                  ),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Radio<String>(
                        value: 'D4F-302',
                        groupValue: _unidadSeleccionada,
                        onChanged: (val) => setState(() => _unidadSeleccionada = val!),
                        activeColor: const Color(0xFF64B5F6),
                        fillColor: WidgetStateProperty.resolveWith((states) => 
                          states.contains(WidgetState.selected) ? const Color(0xFF64B5F6) : Colors.grey.shade400
                        ),
                      ),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text('D4F - 302', style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold)),
                            const SizedBox(height: 4),
                            Text('Mercedes-Benz O500RSD', style: TextStyle(color: Colors.grey.shade400, fontSize: 13)),
                            const SizedBox(height: 4),
                            Text('Servicio 0715 · Lima → Huancayo', style: TextStyle(color: Colors.grey.shade400, fontSize: 13)),
                            const SizedBox(height: 4),
                            Text('Asignada como titular', style: TextStyle(color: Colors.blue.shade200, fontSize: 12, fontWeight: FontWeight.w600)),
                          ],
                        ),
                      )
                    ],
                  ),
                ),
              ),
              
              const SizedBox(height: 16),
              
              // Tarjeta 2
              GestureDetector(
                onTap: () => setState(() => _unidadSeleccionada = 'K2L-316'),
                child: Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: _unidadSeleccionada == 'K2L-316' ? const Color(0xFF141C27) : const Color(0xFF23282F),
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(
                      color: _unidadSeleccionada == 'K2L-316' ? const Color(0xFF4285F4) : const Color(0xFF323842),
                      width: 1.5,
                    ),
                  ),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Radio<String>(
                        value: 'K2L-316',
                        groupValue: _unidadSeleccionada,
                        onChanged: (val) => setState(() => _unidadSeleccionada = val!),
                        activeColor: const Color(0xFF64B5F6),
                        fillColor: WidgetStateProperty.resolveWith((states) => 
                          states.contains(WidgetState.selected) ? const Color(0xFF64B5F6) : Colors.grey.shade400
                        ),
                      ),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text('K2L - 316', style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold)),
                            const SizedBox(height: 4),
                            Text('Mercedes-Benz O500RSD', style: TextStyle(color: Colors.grey.shade400, fontSize: 13)),
                            const SizedBox(height: 4),
                            Text('Servicio 0930 · Huancayo → Ayacucho', style: TextStyle(color: Colors.grey.shade400, fontSize: 13)),
                            const SizedBox(height: 4),
                            Text('Asignada como relevo', style: TextStyle(color: Colors.blue.shade200, fontSize: 12, fontWeight: FontWeight.w600)),
                          ],
                        ),
                      )
                    ],
                  ),
                ),
              ),

              const SizedBox(height: 24),
              
              Text('Rol en este turno', style: TextStyle(color: Colors.white, fontSize: 14, fontWeight: FontWeight.bold)),
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: GestureDetector(
                      onTap: () => setState(() => _rolSeleccionado = 'Titular'),
                      child: Container(
                        padding: const EdgeInsets.symmetric(vertical: 12),
                        decoration: BoxDecoration(
                          color: _rolSeleccionado == 'Titular' ? const Color(0xFF141C27) : const Color(0xFF23282F),
                          borderRadius: BorderRadius.circular(8),
                          border: Border.all(color: _rolSeleccionado == 'Titular' ? const Color(0xFF4285F4) : const Color(0xFF323842)),
                        ),
                        alignment: Alignment.center,
                        child: Text('Titular', style: TextStyle(color: Colors.white, fontWeight: _rolSeleccionado == 'Titular' ? FontWeight.bold : FontWeight.normal)),
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: GestureDetector(
                      onTap: () => setState(() => _rolSeleccionado = 'Relevo'),
                      child: Container(
                        padding: const EdgeInsets.symmetric(vertical: 12),
                        decoration: BoxDecoration(
                          color: _rolSeleccionado == 'Relevo' ? const Color(0xFF141C27) : const Color(0xFF23282F),
                          borderRadius: BorderRadius.circular(8),
                          border: Border.all(color: _rolSeleccionado == 'Relevo' ? const Color(0xFF4285F4) : const Color(0xFF323842)),
                        ),
                        alignment: Alignment.center,
                        child: Text('Relevo', style: TextStyle(color: Colors.white, fontWeight: _rolSeleccionado == 'Relevo' ? FontWeight.bold : FontWeight.normal)),
                      ),
                    ),
                  ),
                ],
              ),
              
              const SizedBox(height: 24),
              
              Text('Odómetro del tablero (km)', style: TextStyle(color: Colors.white, fontSize: 14, fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              TextField(
                controller: _odoController,
                style: const TextStyle(color: Colors.white, fontSize: 20),
                decoration: InputDecoration(
                  filled: true,
                  fillColor: const Color(0xFF14171A),
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(8),
                    borderSide: const BorderSide(color: Color(0xFF323842)),
                  ),
                  enabledBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(8),
                    borderSide: const BorderSide(color: Color(0xFF323842)),
                  ),
                  contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
                ),
              ),

              const Spacer(),
              
              SizedBox(
                height: 56,
                child: ElevatedButton.icon(
                  onPressed: _iniciarConduccion,
                  icon: const Icon(Icons.play_arrow, size: 24),
                  label: const Text('Iniciar conducción de la unidad', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF2E7D32),
                    foregroundColor: Colors.white,
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                  ),
                ),
              ),
              const SizedBox(height: 24),
            ],
          ),
        ),
      ),
    );
  }
}
