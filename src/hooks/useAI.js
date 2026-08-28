import { useState } from "react";
import { requestAI } from "../services/aiService";
import { buildStudyPrompt } from "../utils/prompts";
import { parseQuizResponse } from "../utils/quiz";

export const useAI = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const run = async (request) => {
    setIsLoading(true);
    setError(null);
    try {
      const messages = buildStudyPrompt(request);
      const response = await requestAI({ messages });
      const data = request.action === "quiz" ? parseQuizResponse(response) : response;
      setData(data);
      return data;
    } catch (requestError) {
      if (request.action === "quiz" && !requestError.code) {
        requestError.code = "INVALID_QUIZ_RESPONSE";
      }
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
