# SIGFLO – Aplicación móvil del conductor

Aplicación Flutter que acompaña al conductor durante el viaje.

## Funciones

- Inicio de sesión del conductor y consulta de sus asignaciones de viaje (`asignaciones_screen.dart`).
- Cabina de conducción con interfaz de baja distracción: velocidad, estado de conexión y alertas (`cabina_screen.dart`).
- Justificación de paradas no planificadas desde el modal de parada (`widgets/parada_modal.dart`).
- Almacenamiento local en SQLite de las justificaciones pendientes cuando no hay cobertura, con sincronización posterior (`db/database_helper.dart`).

## Tecnología

Flutter (Dart) · provider · http · shared_preferences · sqflite

## Ejecución

```bash
flutter pub get
flutter run        # la URL del backend se define en lib/services/api_service.dart (baseUrl)
```

> `services/telemetry_service.dart` simula la velocidad y la conectividad para las pruebas de la interfaz; no requiere hardware IoT.
