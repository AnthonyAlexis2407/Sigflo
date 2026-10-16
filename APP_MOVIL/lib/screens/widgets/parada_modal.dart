import 'package:flutter/material.dart';
import '../../services/api_service.dart';

class ParadaModal extends StatefulWidget {
  final String paradaId;
  const ParadaModal({super.key, required this.paradaId});

  @override
  State<ParadaModal> createState() => _ParadaModalState();
}

class _ParadaModalState extends State<ParadaModal> {
  final List<String> _motivos = [
    "Falla Mecánica / Motor",
    "Falla Neumático",
    "Tránsito / Bloqueo",
    "Emergencia Pasajero",
    "Control Policial / SUTRAN",
    "Otro"
  ];
  
  String? _selectedMotivo;
  final TextEditingController _descController = TextEditingController();
  String? _imagePath;
  bool _isSending = false;

  void _tomarFotoEvidencia() {
    // RF091: Adjuntar foto de evidencia (solo cámara directa, bloqueando galería)
    // Se invocaría image_picker con ImageSource.camera
    // Por mock visual, simplemente seteamos un path falso
    setState(() {
      _imagePath = "/storage/emulated/0/DCIM/Camera/IMG_EVID_001.jpg";
    });
    
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Foto de evidencia capturada exitosamente')),
    );
  }

  void _enviarJustificacion() async {
    // Validaciones (RF089)
    if (_selectedMotivo == null) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Seleccione obligatoriamente el motivo de la parada')),
      );
      return;
    }
    
    // Validaciones (RF090)
    final txt = _descController.text.trim();
    if (txt.length < 10) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Ingrese un comentario válido (mínimo 10 caracteres)')),
      );
      return;
    }

    setState(() => _isSending = true);

    final api = ApiService();
    // RF092 y RF093
    final exito = await api.justificarParada(
      widget.paradaId,
      _selectedMotivo!,
      txt,
      _imagePath
    );

    if (mounted) {
      setState(() => _isSending = false);
      if (exito) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Enviado correctamente a Operaciones')),
        );
      } else {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Guardado offline. Se sincronizará al recuperar señal.')),
        );
      }
      
      // RF092: El envío desbloquea de inmediato la interfaz
      Navigator.of(context).pop(); 
    }
  }

  @override
  Widget build(BuildContext context) {
    // RF088: Modal bloqueante
    return Dialog(
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      child: Container(
        padding: const EdgeInsets.all(20),
        width: MediaQuery.of(context).size.width * 0.9,
        child: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Row(
                children: [
                  Icon(Icons.warning_amber_rounded, color: Colors.orange.shade800, size: 28),
                  const SizedBox(width: 12),
                  const Expanded(
                    child: Text(
                      'ALERTA: PARADA NO PLANIFICADA',
                      style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              const Text(
                'El sistema ha detectado una detención fuera de geocerca legal (>3 min). Por favor, justifique el evento inmediatamente.',
                style: TextStyle(fontSize: 13, color: Colors.grey),
              ),
              const SizedBox(height: 20),
              
              const Text('Motivo (Selección única):', style: TextStyle(fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              
              // RF089: Cuadricula de botones excluyentes
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: _motivos.map((m) {
                  final isSelected = _selectedMotivo == m;
                  return InkWell(
                    onTap: () => setState(() => _selectedMotivo = m),
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                      decoration: BoxDecoration(
                        color: isSelected ? Colors.blue.shade800 : Colors.grey.shade200,
                        borderRadius: BorderRadius.circular(8),
                      ),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          if (isSelected) const Icon(Icons.check, size: 16, color: Colors.white),
                          if (isSelected) const SizedBox(width: 4),
                          Text(
                            m, 
                            style: TextStyle(
                              color: isSelected ? Colors.white : Colors.black87,
                              fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
                              fontSize: 12
                            )
                          ),
                        ],
                      ),
                    ),
                  );
                }).toList(),
              ),

              const SizedBox(height: 20),
              // RF090: Comentario explicativo
              TextField(
                controller: _descController,
                maxLines: 3,
                decoration: const InputDecoration(
                  labelText: 'Detalle el motivo de la detención',
                  alignLabelWithHint: true,
                  border: OutlineInputBorder(),
                ),
              ),

              const SizedBox(height: 16),
              
              // RF091: Fotografía de evidencia
              Row(
                children: [
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: _tomarFotoEvidencia,
                      icon: const Icon(Icons.camera_alt),
                      label: Text(_imagePath == null ? 'Tomar Foto Evidencia' : 'Foto Capturada (OK)'),
                      style: OutlinedButton.styleFrom(
                        foregroundColor: _imagePath == null ? Colors.blue.shade700 : Colors.green.shade700,
                        side: BorderSide(color: _imagePath == null ? Colors.blue.shade700 : Colors.green.shade700),
                      ),
                    ),
                  ),
                ],
              ),
              if (_imagePath != null)
                const Padding(
                  padding: EdgeInsets.only(top: 4.0),
                  child: Text('Solo cámara nativa (RN-APP-11)', style: TextStyle(fontSize: 10, color: Colors.grey)),
                ),

              const SizedBox(height: 24),
              SizedBox(
                height: 48,
                child: ElevatedButton(
                  onPressed: _isSending ? null : _enviarJustificacion,
                  child: _isSending
                    ? const SizedBox(height: 20, width: 20, child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2))
                    : const Text('ENVIAR JUSTIFICACIÓN A OPERACIONES'),
                ),
              )
            ],
          ),
        ),
      ),
    );
  }
}
