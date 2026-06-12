import moodIcon from "../../assets/icons/mood-icon.png";
import statisticsIcon from "../../assets/icons/StatistickIcon.png";
import testIcon from "../../assets/icons/TestIcon.png";

import NavItem from "./NavItem";

function SidebarNavigation({
  activePage,
  setActivePage
}) {

  return (

    <div className="
      px-2
      space-y-2
    ">

      <NavItem
        icon={moodIcon}
        label="Самопочуття"
        active={activePage === "mood"}
        onClick={() =>
          setActivePage("mood")
        }
      />

      <NavItem
        icon={statisticsIcon}
        label="Статистика"
        active={activePage === "statistics"}
        onClick={() =>
          setActivePage("statistics")
        }
      />

      <button
        onClick={() =>
          setActivePage("tests")
        }
        className={`
          flex
          items-center
          gap-3
          w-full
          px-4
          py-3
          rounded-lg
          transition

          ${
            activePage === "tests"
              ? "bg-gray-800"
              : "hover:bg-gray-800"
          }
        `}
      >

        <img
          src={testIcon}
          alt="tests"
          className="
            w-8
            h-8
            object-contain
          "
        />

        <span className="
          text-sm
          font-medium
        ">
          Тести
        </span>

      </button>

    </div>

  );

}

export default SidebarNavigation;