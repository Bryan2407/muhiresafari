import { useState, useCallback } from "react";
import { ApiError } from "@/lib/api-client";
import { useToast } from "@/hooks/use-toast";
import { ERROR_MESSAGES } from "@/constants";

interface UseApiState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

interface UseApiReturn<T> extends UseApiState<T> {
  execute: () => Promise<T | null>;
  reset: () => void;
}

// Generic hook for API calls with loading/error state
export function useApi<T>(
  apiFunction: () => Promise<T>,
  options?: {
    showErrorToast?: boolean;
    onSuccess?: (data: T) => void;
    onError?: (error: string) => void;
  }
): UseApiReturn<T> {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    isLoading: false,
    error: null,
  });

  const { toast } = useToast();
  const { showErrorToast = true, onSuccess, onError } = options || {};

  const execute = useCallback(async (): Promise<T | null> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const data = await apiFunction();
      setState({ data, isLoading: false, error: null });
      onSuccess?.(data);
      return data;
    } catch (err) {
      let errorMessage = ERROR_MESSAGES.GENERIC;

      if (err instanceof ApiError) {
        errorMessage = err.message;
        
        if (err.status === 401) {
          errorMessage = ERROR_MESSAGES.UNAUTHORIZED;
        } else if (err.status === 404) {
          errorMessage = ERROR_MESSAGES.NOT_FOUND;
        }
      } else if (err instanceof Error) {
        if (err.message.includes("fetch")) {
          errorMessage = ERROR_MESSAGES.NETWORK;
        } else {
          errorMessage = err.message;
        }
      }

      setState({ data: null, isLoading: false, error: errorMessage });

      if (showErrorToast) {
        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
        });
      }

      onError?.(errorMessage);
      return null;
    }
  }, [apiFunction, showErrorToast, onSuccess, onError, toast]);

  const reset = useCallback(() => {
    setState({ data: null, isLoading: false, error: null });
  }, []);

  return { ...state, execute, reset };
}
