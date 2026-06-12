import ChatHeader from "../components/chat/ChatHeader";
import MessageList from "../components/chat/MessageList";
import ChatInput from "../components/chat/ChatInput";

import {
  generateChatPDF
} from "../utils/pdfGenerator";

import useChat from "../hooks/useChat";

function ChatWindow({
  currentSessionId,
  setCurrentSessionId
}) {

  const {
    messages,
    input,
    setInput,
    loading,
    sendMessage,
    messagesEndRef
  } = useChat({
    currentSessionId,
    setCurrentSessionId
  });

  return (

    <div className="
      flex-1
      bg-gray-900
      text-white
      flex
      flex-col
      min-w-0
      overflow-hidden
      w-full
    ">

      <ChatHeader
        generateChatPDF={() =>
          generateChatPDF(messages)
        }
      />

      <MessageList
        messages={messages}
        loading={loading}
        messagesEndRef={messagesEndRef}
      />

      <ChatInput
        input={input}
        setInput={setInput}
        sendMessage={sendMessage}
      />

    </div>

  );

}

export default ChatWindow;