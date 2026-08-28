const createServiceError = (code, message) => {
  const error = new Error(message);
  error.code = code;
  return error;
};

const extractResponseText = (response) => {
  if (typeof response === "string") return response.trim();

  const content = response?.message?.content ?? response?.content;
  if (typeof content === "string") return content.trim();

  if (Array.isArray(content)) {
    return content
      .map((item) => (typeof item === "string" ? item : item?.text ?? ""))
      .join("")
      .trim();
  }

  return "";
};

const normalizePuterError = (originalError) => {
  const providerCode = originalError?.code ?? originalError?.error;

  if (providerCode === "auth_window_closed") {
    return createServiceError("AUTH_CANCELED", "La autorización fue cancelada.");
  }

  if (providerCode === "popup_blocked") {
    return createServiceError("POPUP_BLOCKED", "El navegador bloqueó la autorización.");
  }

  const error = createServiceError(
    "AI_REQUEST_FAILED",
    originalError?.msg ?? originalError?.message ?? "No fue posible generar la respuesta.",
  );
  error.cause = originalError;
  return error;
};

export const requestAI = async ({ messages }) => {
  const puterAI = window.puter?.ai;
  if (!puterAI?.chat) {
    throw createServiceError(
      "PUTER_UNAVAILABLE",
      "Puter.js no está disponible en este momento.",
    );
  }

  try {
    const response = await puterAI.chat(messages, {
      temperature: 0.25,
      max_tokens: 1200,
    });
    const text = extractResponseText(response);

    if (!text) {
      throw createServiceError("EMPTY_RESPONSE", "La IA devolvió una respuesta vacía.");
    }

    return text;
  } catch (error) {
    if (error?.code === "EMPTY_RESPONSE") throw error;
    throw normalizePuterError(error);
  }
};
