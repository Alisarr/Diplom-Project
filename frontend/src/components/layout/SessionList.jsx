import SessionItem from "./SessionItem";

function SessionList({
  sessions,
  currentSessionId,
  setCurrentSessionId,
  setActivePage,
  setChatToDelete
}) {

  return (

    <div className="
      flex-1
      overflow-y-auto
      px-3
      pb-4
      space-y-2
    ">

      {sessions.map((session) => (

        <SessionItem
          key={session.id}
          session={session}
          currentSessionId={currentSessionId}
          setCurrentSessionId={setCurrentSessionId}
          setActivePage={setActivePage}
          setChatToDelete={setChatToDelete}
        />

      ))}

    </div>

  );

}

export default SessionList;