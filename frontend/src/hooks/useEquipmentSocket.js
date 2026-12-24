import { useEffect, useRef } from "react";

const WS_URL =
  import.meta.env.VITE_WS_URL || `${window.location.protocol === "https:" ? "wss:" : "ws:"}//${window.location.host}/ws/equipment`;

export default function useEquipmentSocket(onEquipmentChange) {
  const callbackRef = useRef(onEquipmentChange);

  // Keep the callback updated without reconnecting the socket.
  useEffect(() => {
    callbackRef.current = onEquipmentChange;
  }, [onEquipmentChange]);

  useEffect(() => {
    let socket;
    let reconnectTimer;
    let isUnmounted = false;

    function connect() {
      if (isUnmounted) return;

      socket = new WebSocket(WS_URL);

      socket.onopen = () => {
        console.log("WebSocket connected");
      };

      socket.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);

          if (message.event?.startsWith("equipment.")) {
            callbackRef.current?.(message);
          }
        } catch (error) {
          console.error("Invalid WebSocket message:", error);
        }
      };

      socket.onclose = () => {
        console.log("WebSocket disconnected");

        if (!isUnmounted) {
          reconnectTimer = setTimeout(connect, 3000);
        }
      };

      socket.onerror = (error) => {
        console.error("WebSocket error:", error);
        socket.close();
      };
    }

    connect();

    return () => {
      isUnmounted = true;
      clearTimeout(reconnectTimer);
      socket?.close();
    };
  }, []);
}