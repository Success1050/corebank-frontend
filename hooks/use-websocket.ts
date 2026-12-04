"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type SocketStatus = "connecting" | "open" | "closed";

type Options<T> = {
  /** Called for every message (already JSON-parsed when possible). */
  onMessage?: (data: T) => void;
  /** Set false to hold off connecting (e.g. until the user is known). */
  enabled?: boolean;
  /** Max reconnect delay in ms (exponential backoff up to this). */
  maxBackoff?: number;
};

/**
 * Reusable WebSocket hook with automatic reconnect.
 *
 * SECURITY: never put the API key or JWT in the URL — it shows up in the
 * Network tab (WS tab) and in server logs. Instead, fetch a short-lived,
 * single-use ticket from a Route Handler and pass it here, or connect to a
 * same-origin socket that authenticates via the httpOnly cookie.
 *
 * Tip: pair with TanStack Query — in `onMessage`, call
 * `queryClient.setQueryData(...)` or `invalidateQueries(...)` so realtime
 * events update cached server data.
 */
export function useWebSocket<T = unknown>(
  url: string | null,
  { onMessage, enabled = true, maxBackoff = 30_000 }: Options<T> = {},
) {
  const [status, setStatus] = useState<SocketStatus>("closed");
  const socketRef = useRef<WebSocket | null>(null);
  const onMessageRef = useRef(onMessage);

  useEffect(() => {
    onMessageRef.current = onMessage;
  }, [onMessage]);

  useEffect(() => {
    if (!url || !enabled) return;

    let retries = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let disposed = false;

    const connect = () => {
      setStatus("connecting");
      const ws = new WebSocket(url);
      socketRef.current = ws;

      ws.onopen = () => {
        retries = 0;
        setStatus("open");
      };
      ws.onmessage = (event) => {
        let data: unknown = event.data;
        try {
          data = JSON.parse(event.data);
        } catch {
          /* non-JSON payload */
        }
        onMessageRef.current?.(data as T);
      };
      ws.onclose = () => {
        setStatus("closed");
        if (disposed) return;
        const delay = Math.min(1000 * 2 ** retries++, maxBackoff);
        timer = setTimeout(connect, delay);
      };
      ws.onerror = () => ws.close();
    };

    connect();

    return () => {
      disposed = true;
      clearTimeout(timer);
      socketRef.current?.close();
      socketRef.current = null;
    };
  }, [url, enabled, maxBackoff]);

  const send = useCallback((data: unknown) => {
    const ws = socketRef.current;
    if (ws?.readyState === WebSocket.OPEN) {
      ws.send(typeof data === "string" ? data : JSON.stringify(data));
      return true;
    }
    return false;
  }, []);

  return { status, send };
}
