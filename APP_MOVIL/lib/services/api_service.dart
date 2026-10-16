import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import '../db/database_helper.dart';

class ApiService {
  static const String baseUrl = 'http://10.0.2.2:8000/api/v1'; // Emulator localhost

  // RF081
  Future<bool> loginConductor(String dni, String password) async {
    try {
      final response = await http.post(
        Uri.parse('$baseUrl/auth/login-conductor'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'dni': dni, 'password': password}),
      );

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        final prefs = await SharedPreferences.getInstance();
        await prefs.setString('token', data['access_token']);
        await prefs.setString('conductor_nombre', data['nombre']);
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  // RF082
  Future<List<Map<String, dynamic>>> getAsignaciones() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final token = prefs.getString('token');
      
      final response = await http.get(
        Uri.parse('$baseUrl/operaciones/mis-asignaciones'),
        headers: {'Authorization': 'Bearer $token'},
      );

      if (response.statusCode == 200) {
        List<dynamic> data = jsonDecode(response.body);
        return List<Map<String, dynamic>>.from(data);
      }
      return [];
    } catch (e) {
      // Retorno mockeado para demostración si el backend no está disponible
      return [
        {
          'id': 'ASIG-1029',
          'placa': 'B7A-921',
          'ruta': 'Lima - Huancayo (PE-22)',
          'salida': '20:30 hrs',
          'copiloto': 'Luis Mendoza'
        }
      ];
    }
  }

  // RF092 y RF093
  Future<bool> justificarParada(String paradaId, String motivo, String descripcion, String? imagePath) async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final token = prefs.getString('token');
      
      var request = http.MultipartRequest('POST', Uri.parse('$baseUrl/operaciones/paradas/$paradaId/justificar'));
      request.headers['Authorization'] = 'Bearer $token';
      request.fields['motivo'] = motivo;
      request.fields['descripcion'] = descripcion;
      
      if (imagePath != null) {
        request.files.add(await http.MultipartFile.fromPath('evidencia', imagePath));
      }

      final streamedResponse = await request.send();
      if (streamedResponse.statusCode == 200) {
        return true;
      } else {
        throw Exception("Fallo en servidor");
      }
    } catch (e) {
      // RF093: Falla de red, guardar localmente
      await DatabaseHelper.instance.insertJustificacion({
        'paradaId': paradaId,
        'motivo': motivo,
        'descripcion': descripcion,
        'imagePath': imagePath ?? '',
        'timestamp': DateTime.now().toIso8601String()
      });
      return false; // Retorna false para indicar que se guardó offline
    }
  }
}
