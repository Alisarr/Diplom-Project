function DeleteChatModal({
  chatToDelete,
  setChatToDelete,
  deleteChat
}) {

  if (!chatToDelete)
    return null;

  return (

    <div className="
      fixed
      inset-0
      bg-black/50
      backdrop-blur-sm
      flex
      items-center
      justify-center
      z-50
    ">

      <div className="
        bg-gray-800
        p-6
        rounded-xl
        w-[340px]
        shadow-xl
        border
        border-gray-700
      ">

        <div className="
          text-lg
          font-semibold
          mb-2
        ">
          Видалити чат?
        </div>

        <div className="
          text-sm
          text-gray-400
          mb-6
        ">
          Цю дію неможливо скасувати
        </div>

        <div className="
          flex
          justify-end
          gap-3
        ">

          <button
            onClick={() =>
              setChatToDelete(null)
            }
            className="
              px-4
              py-2
              bg-gray-700
              rounded-lg
              hover:bg-gray-600
              transition
            "
          >
            Скасувати
          </button>

          <button
            onClick={() => {

              deleteChat(
                chatToDelete
              );

              setChatToDelete(
                null
              );

            }}
            className="
              px-4
              py-2
              bg-red-600
              rounded-lg
              hover:bg-red-500
              transition
            "
          >
            Видалити
          </button>

        </div>

      </div>

    </div>

  );

}

export default DeleteChatModal;