import { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = "info") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);

    // auto-remove after 2.5s
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2500);
  }, []);

  const getTypeClasses = (type) => {
    switch (type) {
      case "success":
        return "border-emerald-400 bg-emerald-50 text-emerald-800";
      case "error":
        return "border-red-400 bg-red-50 text-red-800";
      default:
        return "border-slate-200 bg-white text-slate-800";
    }
  };

  const getTypeEmoji = (type) => {
    switch (type) {
      case "success":
        return "✅";
      case "error":
        return "⚠️";
      default:
        return "ℹ️";
    }
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* Toast container */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-xs">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`flex items-start gap-2 rounded-lg border shadow-md px-3 py-2 text-sm ${getTypeClasses(
              toast.type
            )}`}
          >
            <span className="text-lg leading-none">
              {getTypeEmoji(toast.type)}
            </span>
            <span className="leading-snug">{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
