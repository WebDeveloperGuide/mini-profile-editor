"use client";

import { useToastStore } from "@/app/lib/stores/toast-store";
import { useEffect } from "react";

export function CustomToast() {
  const { message, hideToast } = useToastStore();

  useEffect(() => {
    if (message) {
      const timeout = setTimeout(() => hideToast(), 3000);
      return () => clearTimeout(timeout);
    }
  }, [message, hideToast]);

  if (!message) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-green-600 text-white px-4 py-2 rounded shadow-lg z-50">
      {message}
    </div>
  );
}
