function MessageBubble({ text, sender }) {
  const isUser = sender === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3`}>
      <div
        className={`
          px-4 py-2 rounded-2xl max-w-md
          ${isUser
            ? "bg-blue-600 text-white"
            : "bg-gray-800 text-white"}
        `}
      >
        {text}
      </div>
    </div>
  );
}

export default MessageBubble;