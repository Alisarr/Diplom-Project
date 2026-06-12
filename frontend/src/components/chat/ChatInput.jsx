function ChatInput({
  input,
  setInput,
  sendMessage
}) {

  return (

    <div className="
      p-2
      sm:p-4
      border-t
      border-gray-700
      flex
      gap-2
      shrink-0
    ">

      <input
        type="text"
        placeholder="Введіть повідомлення..."
        value={input}
        onChange={(e) =>
          setInput(e.target.value)
        }
        className="
          flex-1
          p-2
          sm:p-3
          rounded-lg
          bg-gray-800
          outline-none
          text-sm
          sm:text-base
        "
        onKeyDown={(e) => {

          if (e.key === "Enter") {
            sendMessage();
          }

        }}
      />

      <button
        onClick={sendMessage}
        className="
          bg-blue-600
          px-3
          sm:px-4
          py-2
          rounded-lg
          hover:bg-blue-700
          transition
          text-sm
          sm:text-base
        "
      >
        Send
      </button>

    </div>

  );

}

export default ChatInput;