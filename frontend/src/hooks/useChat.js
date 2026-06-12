import {
  useState,
  useEffect,
  useRef
} from "react";

import {
  fetchChatMessages,
  sendChatMessage
} from "../services/chatService";

import {
  createSession
} from "../services/sessionService";

function useChat({
  currentSessionId,
  setCurrentSessionId
}) {

  const [messages, setMessages] =
    useState([
      {
        text:
          "Доброго дня! Як ви себе почуваєте сьогодні?",
        sender: "ai",
      },
    ]);

  const [input, setInput] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const messagesEndRef =
    useRef(null);

  // AUTO SCROLL

  useEffect(() => {

    messagesEndRef.current
      ?.scrollIntoView({
        behavior: "smooth",
      });

  }, [messages, loading]);

  // FETCH MESSAGES

  const fetchMessages = async () => {

    if (!currentSessionId)
      return;

    try {

      const data =
        await fetchChatMessages(
          currentSessionId
        );

      const formattedMessages = [];

      data.forEach((msg) => {

        formattedMessages.push({
          text: msg.user_message,
          sender: "user",
        });

        formattedMessages.push({
          text: msg.ai_response,
          sender: "ai",
        });

      });

      if (
        formattedMessages.length === 0
      ) {

        setMessages([
          {
            text:
              "Доброго дня! Як ви себе почуваєте сьогодні?",
            sender: "ai",
          },
        ]);

      } else {

        setMessages(
          formattedMessages
        );

      }

    } catch (error) {

      console.error(error);

    }

  };

  // LOAD CHAT

  useEffect(() => {

    fetchMessages();

  }, [currentSessionId]);

  // SEND MESSAGE

  const sendMessage = async () => {

    if (!currentSessionId) {

      const newSession =
        await createSession();

      if (window.refreshSessions) {

        await window.refreshSessions();

      }

      setCurrentSessionId(
        newSession.id
      );

      return;

    }

    if (!input.trim())
      return;

    const userMessage = {
      text: input,
      sender: "user",
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    setInput("");

    setLoading(true);

    try {

      await sendChatMessage({
        message: userMessage.text,
        sessionId: currentSessionId,
      });

      await fetchMessages();

      if (window.refreshSessions) {

        window.refreshSessions();

      }

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  };

  return {

    messages,
    input,
    setInput,
    loading,
    sendMessage,
    messagesEndRef,

  };

}

export default useChat;