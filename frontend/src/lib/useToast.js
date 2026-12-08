import { useCallback, useState } from "react";

export function useToast() {
  const [toast, setToast] = useState({ message: "", key: 0 });

  const showToast = useCallback((message) => {
    setToast((current) => ({
      message,
      key: current.key + 1,
    }));
  }, []);

  const closeToast = useCallback(() => {
    setToast((current) => ({
      ...current,
      message: "",
    }));
  }, []);

  return { toast, showToast, closeToast };
}