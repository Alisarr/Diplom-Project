import { API_URL }
from "../config/api";

export const createSession = async () => {

  const response =
    await fetch(
      `${API_URL}/sessions`,
      {
        method: "POST"
      }
    );

  return await response.json();

};

export const deleteSession = async (id) => {

  await fetch(
    `${API_URL}/sessions/${id}`,
    {
      method: "DELETE"
    }
  );

};