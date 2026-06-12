function SessionItem({
  session,
  currentSessionId,
  setCurrentSessionId,
  setActivePage,
  setChatToDelete
}) {

  return (

    <div
      className={`
        flex
        justify-between
        items-center
        p-3
        rounded-lg
        cursor-pointer
        hover:bg-gray-800

        ${
          session.id === currentSessionId
            ? "bg-gray-800"
            : ""
        }
      `}
    >

      <div
        className="flex-1"
        onClick={() => {

          setCurrentSessionId(
            session.id
          );

          setActivePage(
            "chat"
          );

        }}
      >
        {session.title}
      </div>

      <button
        onClick={(e) => {

          e.stopPropagation();

          setChatToDelete(
            session.id
          );

        }}
        className="
          text-gray-400
          hover:text-red-500
          px-2
          text-lg
          transition
        "
      >
        ✕
      </button>

    </div>

  );

}

export default SessionItem;