import {
  createSession
} from "../../services/sessionService";

import SidebarNavigation from "./SidebarNavigation";
import SessionList from "./SessionList";

function Sidebar({
  sessions,
  currentSessionId,
  setCurrentSessionId,
  activePage,
  setActivePage,
  isOpen,
  setIsOpen,
  setChatToDelete
}) {

  // CREATE CHAT

  const createNewChat = async () => {

    try {

      const newSession =
        await createSession();

      setCurrentSessionId(
        newSession.id
      );

      if (window.refreshSessions) {
        window.refreshSessions();
      }

    } catch (error) {

      console.error(error);

    }

  };

  return (

    <div className={`
      fixed
      top-0
      left-0
      h-full
      w-[260px]
      bg-gray-950
      text-white
      flex
      flex-col
      border-r
      border-gray-800
      z-40
      transition-transform
      duration-300

      ${
        isOpen
          ? "translate-x-0"
          : "-translate-x-full"
      }

      lg:translate-x-0
      lg:static
    `}>

      {/* HEADER */}

      <div className="
        h-[72px]
        px-5
        flex
        items-center
        text-xl
        font-semibold
        border-b
        border-gray-800
        shrink-0
      ">
        Astra
      </div>

      {/* NEW CHAT */}

      <div className="
        p-4
        shrink-0
      ">

        <button
          onClick={createNewChat}
          className="
            w-full
            p-3
            bg-blue-600
            rounded-xl
            hover:bg-blue-700
            transition
            font-medium
          "
        >
          + Новий чат
        </button>

      </div>

      {/* NAVIGATION */}

      <div className="
        px-3
        pb-3
        shrink-0
      ">

        <SidebarNavigation
          activePage={activePage}
          setActivePage={setActivePage}
        />

      </div>

      {/* SESSIONS */}

     <SessionList
      sessions={sessions}
     currentSessionId={currentSessionId}
     setCurrentSessionId={setCurrentSessionId}
     setActivePage={setActivePage}
     setChatToDelete={setChatToDelete}
     />

    </div>

  );

}

export default Sidebar;