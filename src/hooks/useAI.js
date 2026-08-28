import { useState } from "react";
import { requestAI } from "../services/aiService";

export const useAI = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const run = async (request) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await requestAI(request);
      setData(response);
      return response;
    } catch (requestError) {
      setError(requestError);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setData(null);
    setError(null);
  };

  return { data, error, isLoading, run, reset };
};
