function ChatHeader({
  generateChatPDF
}) {

  return (

    <div className="
      h-[74px]
      px-5
      border-b
      border-gray-700
      flex
      justify-between
      items-center
      gap-4
      shrink-0
    ">

      <div className="
        text-2xl
        font-semibold
        whitespace-nowrap
      ">
        Психологічний Асистент
      </div>

      <button
        onClick={generateChatPDF}
        className="
          bg-blue-600
          px-4
          py-2
          rounded-lg
          text-sm
          hover:bg-blue-500
          transition
          whitespace-nowrap
        "
      >
        📄 Завантажити PDF
      </button>

    </div>

  );

}

export default ChatHeader;