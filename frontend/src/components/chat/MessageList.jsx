import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";

function MessageList({
  messages,
  loading,
  messagesEndRef
}) {

  return (

    <div className="
      flex-1
      p-3
      overflow-y-auto
      sm:p-4
    ">

      {messages.map((msg, index) => (

        <MessageBubble
          key={index}
          text={msg.text}
          sender={msg.sender}
        />

      ))}

      {loading && <TypingIndicator />}

      <div ref={messagesEndRef}></div>

    </div>

  );

}

export default MessageList;