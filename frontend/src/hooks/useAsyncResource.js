import { useCallback, useEffect, useState } from "react";
import { getApiErrorMessage } from "../services/apiError";

export function useAsyncResource(loader, fallbackMessage, initialData = null) {
  const [data, setData] = useState(initialData);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setError("");
    loader()
      .then((result) => {
        if (active) {
          setData(result);
        }
      })
      .catch((requestError) => {
        if (active) {
          setData(initialData);
          setError(getApiErrorMessage(requestError, fallbackMessage));
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [loader, fallbackMessage, initialData, reloadToken]);

  const reload = useCallback(() => setReloadToken((value) => value + 1), []);
  return { data, setData, isLoading, error, reload };
}
