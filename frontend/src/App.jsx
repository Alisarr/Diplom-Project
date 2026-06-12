import { useState, useEffect } from "react";

import Sidebar from "./components/layout/Sidebar";
import DeleteChatModal from "./components/layout/DeleteChatModal";

import ChatPage from "./pages/ChatPage";
import MoodPage from "./pages/MoodPage";
import StatisticsPage from "./pages/StatisticsPage";
import TestsPage from "./pages/TestsPage";

import {
  deleteSession
} from "./services/sessionService";

import { API_URL }
from "./config/api";

function App() {

  const [isOpen, setIsOpen] =
    useState(false);

  const [currentSessionId, setCurrentSessionId] =
    useState(null);

  const [sessions, setSessions] =
    useState([]);

  const [chatToDelete, setChatToDelete] =
    useState(null);

  const [activePage, setActivePage] =
    useState("chat");

  // FETCH SESSIONS

  const fetchSessions = async () => {

    try {

      const response =
        await fetch(
          `${API_URL}/sessions`
        );

      const data =
        await response.json();

      setSessions(data);

    } catch (error) {

      console.error(error);

    }

  };

  // DELETE CHAT

  const deleteChat = async (id) => {

    try {

      await deleteSession(id);

      await fetchSessions();

    } catch (error) {

      console.error(error);

    }

  };

  // LOAD

  useEffect(() => {

    fetchSessions();

    window.refreshSessions =
      fetchSessions;

  }, []);

  return (

    <div className="
      flex
      h-screen
      bg-gray-900
      text-white
      overflow-hidden
    ">

      {/* SIDEBAR */}

      <Sidebar
        sessions={sessions}
        currentSessionId={currentSessionId}
        setCurrentSessionId={setCurrentSessionId}
        fetchSessions={fetchSessions}
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        chatToDelete={chatToDelete}
        setChatToDelete={setChatToDelete}
      />

      {/* DELETE MODAL */}

      <DeleteChatModal
        chatToDelete={chatToDelete}
        setChatToDelete={setChatToDelete}
        deleteChat={deleteChat}
      />

      {/* OVERLAY */}

      {isOpen && (

        <div
          onClick={() =>
            setIsOpen(false)
          }
          className="
            fixed
            inset-0
            bg-black/40
            z-30
            lg:hidden
          "
        />

      )}

      {/* MAIN CONTENT */}

      <div className="
        flex-1
        flex
        flex-col
        overflow-hidden
        min-w-0
        relative
        w-full
      ">

        {/* BURGER */}

        {!isOpen && (

          <button
            onClick={() =>
              setIsOpen(true)
            }
            className="
              lg:hidden
              fixed
              top-4
              left-4
              z-50
              bg-gray-800/80
              backdrop-blur
              text-white
              p-2
              rounded-lg
              shadow
              hover:bg-gray-700
              transition
              opacity-40
              hover:opacity-100
            "
          >
            ☰
          </button>

        )}

        {/* PAGES */}

        {activePage === "chat" && (

          <ChatPage
            currentSessionId={currentSessionId}
            setCurrentSessionId={setCurrentSessionId}
          />

        )}

        {activePage === "mood" &&
          <MoodPage />
        }

        {activePage === "statistics" &&
          <StatisticsPage />
        }

        {activePage === "tests" &&
          <TestsPage />
        }

      </div>

    </div>

  );

}

export default App;