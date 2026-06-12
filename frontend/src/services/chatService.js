import { API_URL }
from "../config/api";

export const fetchChatMessages = async (
  sessionId
) => {

  const response =
    await fetch(
      `${API_URL}/messages/${sessionId}`
    );

  return await response.json();

};

export const sendChatMessage = async ({
  message,
  sessionId
}) => {

  const response =
    await fetch(
      `${API_URL}/message`,
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          user_message: message,
          session_id: sessionId,
        }),
      }
    );

  return await response.json();

};