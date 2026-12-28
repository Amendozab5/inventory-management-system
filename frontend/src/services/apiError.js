export function getApiErrorMessage(error, fallback) {
  const data = error?.response?.data;
  if (data?.fieldErrors) {
    const messages = Object.values(data.fieldErrors).filter(Boolean);
    if (messages.length > 0) {
      return messages.join(" ");
    }
  }
  if (typeof data?.message === "string" && data.message.trim()) {
    return data.message;
  }
  return fallback;
}
