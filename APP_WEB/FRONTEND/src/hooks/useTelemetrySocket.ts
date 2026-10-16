import { useState, useEffect, useRef } from 'react';

export interface TelemetryData {
  placa: string;
  velocidad: number;
  rpm: number;
  temperatura: number;
  lat: number;
  lng: number;
  alerta?: string;
}

export function useTelemetrySocket(url: string) {
  const [telemetry, setTelemetry] = useState<TelemetryData | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    // Inicializar WebSocket
    socketRef.current = new WebSocket(url);

    socketRef.current.onopen = () => {
      setIsConnected(true);
      console.log('WebSocket Conectado');
    };

    socketRef.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data) as TelemetryData;
        setTelemetry(data);
      } catch (e) {
        console.error("Error procesando telemetría", e);
      }
    };

    socketRef.current.onclose = () => {
      setIsConnected(false);
      console.log('WebSocket Desconectado');
      // Podríamos añadir lógica de reconexión aquí
    };

    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, [url]);

  return { telemetry, isConnected };
}
