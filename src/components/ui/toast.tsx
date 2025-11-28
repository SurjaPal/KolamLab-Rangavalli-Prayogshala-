import React, { createContext, useContext, useState, useCallback } from "react";
import { X } from "lucide-react";
import { cn } from "../../lib/utils";

type ToastType = "default" | "destructive";

interface ToastItem {
  id: number;
  title?: string;
  description?: string;
  type?: ToastType;
}

interface ToastContextValue {
  addToast: (toast: Omit<ToastItem, "id">) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback((toast: Omit<ToastItem, "id">) => {
    setToasts((prev) => [
      ...prev,
      { id: Date.now(), type: "default", ...toast },
    ]);

    setTimeout(() => {
      setToasts((prev) => prev.slice(1));
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}

      {/* Viewport */}
      <div className="fixed top-4 right-4 w-80 space-y-3 z-[9999]">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(
              "p-4 rounded-lg shadow-lg border bg-white text-black flex justify-between items-start transition-all animate-slide-in",
              toast.type === "destructive" &&
                "bg-red-600 text-white border-red-400"
            )}
          >
            <div>
              {toast.title && (
                <div className="font-semibold text-sm">{toast.title}</div>
              )}
              {toast.description && (
                <div className="text-xs mt-1 opacity-80">
                  {toast.description}
                </div>
              )}
            </div>

            <button
              onClick={() =>
                setToasts((prev) => prev.filter((t) => t.id !== toast.id))
              }
              className="ml-2 opacity-70 hover:opacity-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx)
    throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}
