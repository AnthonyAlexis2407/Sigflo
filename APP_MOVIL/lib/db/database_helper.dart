import 'package:sqflite/sqflite.dart';
import 'package:path/path.dart';

class DatabaseHelper {
  static final DatabaseHelper instance = DatabaseHelper._init();
  static Database? _database;

  DatabaseHelper._init();

  Future<Database> get database async {
    if (_database != null) return _database!;
    _database = await _initDB('sigflo_offline.db');
    return _database!;
  }

  Future<Database> _initDB(String filePath) async {
    final dbPath = await getDatabasesPath();
    final path = join(dbPath, filePath);

    return await openDatabase(path, version: 1, onCreate: _createDB);
  }

  Future _createDB(Database db, int version) async {
    // RF093: Almacenar justificación en modo local si no hay cobertura
    await db.execute('''
CREATE TABLE JUSTIFICACIONES_PENDIENTES_OFFLINE (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  paradaId TEXT NOT NULL,
  motivo TEXT NOT NULL,
  descripcion TEXT NOT NULL,
  imagePath TEXT,
  timestamp TEXT NOT NULL
)
''');
  }

  Future<int> insertJustificacion(Map<String, dynamic> row) async {
    final db = await instance.database;
    return await db.insert('JUSTIFICACIONES_PENDIENTES_OFFLINE', row);
  }

  Future<List<Map<String, dynamic>>> getPendingJustificaciones() async {
    final db = await instance.database;
    return await db.query('JUSTIFICACIONES_PENDIENTES_OFFLINE');
  }

  Future<int> deleteJustificacion(int id) async {
    final db = await instance.database;
    return await db.delete('JUSTIFICACIONES_PENDIENTES_OFFLINE', where: 'id = ?', whereArgs: [id]);
  }
}
