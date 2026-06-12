import { useState } from "react";

function MoodHeatmap({ data }) {

  /*
  ========================================
  CONFIG
  ========================================
  */

  const DAYS_OF_WEEK = [
    "Пн","Вт","Ср","Чт","Пт","Сб","Нд"
  ];

  const MOOD_COLORS = {
    "Спокій": "bg-green-500",
    "Радість": "bg-emerald-400",
    "Мотивація": "bg-blue-500",
    "Напруження": "bg-yellow-400",
    "Тривога": "bg-red-500",
    "Втома": "bg-gray-500"
  };

  const STREAK_STICKERS = [
    "🌱","🌿","🍀","🌳","🔥",
    "⭐","🚀","💎","👑","🏆",
    "🥇","⚡","🌟","🧠","🦾",
    "🧘","🛡️","🗿","🌌","🧭",
    "🚴","🧗","🏔️","🌋","🪐",
    "☄️","🌠","🧿","🧬","∞"
  ];

  /*
  ========================================
  STATE
  ========================================
  */

  const [hoveredDate, setHoveredDate] =
    useState(null);

  const [currentMonthOffset, setCurrentMonthOffset] =
    useState(0);

  /*
  ========================================
  DATE CONSTANTS
  ========================================
  */

  const today =
    new Date()
      .toISOString()
      .split("T")[0];

  const todayIndex =
    (new Date().getDay() + 6) % 7;

  /*
  ========================================
  UTILS
  ========================================
  */

  const groupByDate = (data) => {

    const map = {};

    data.forEach(item => {

      const date =
        item.date.split("T")[0];

      if (!map[date]) {
        map[date] = {};
      }

      map[date][item.period] =
        item.mood;

    });

    return map;

  };

  const getLastMood = (periods = {}) => {

    if (periods["вечір"])
      return periods["вечір"];

    if (periods["день"])
      return periods["день"];

    if (periods["ранок"])
      return periods["ранок"];

    return null;

  };

  const normalizePeriods = (periods = {}) => {

    const lastMood =
      getLastMood(periods);

    return {

      "ранок":
        periods["ранок"] || lastMood,

      "день":
        periods["день"] || lastMood,

      "вечір":
        periods["вечір"] || lastMood

    };

  };

 const getMonthTitle = () => {
  const now = new Date();

  const target = new Date(
    now.getFullYear(),
    now.getMonth() - currentMonthOffset,
    1
  );

  return target.toLocaleDateString("uk-UA", {
    month: "long",
    year: "numeric"
  });
 };

  const getMonthDays = () => {

  const now = new Date();

  const target = new Date(
    now.getFullYear(),
    now.getMonth() - currentMonthOffset, // ← ВАЖНО
    1
  );

  const year = target.getFullYear();
  const month = target.getMonth();

  const daysInMonth = new Date(
    year,
    month + 1,
    0
  ).getDate();

  const days = [];

  for (let day = 1; day <= daysInMonth; day++) {

    const date = new Date(year, month, day)
      .toISOString()
      .split("T")[0];

    days.push(date);
  }

  return days;
 };

  const calculateStreak = (grouped) => {

    const dates =
      Object.keys(grouped)
        .sort()
        .reverse();

    let streak = 0;

    let currentDate =
      new Date();

    for (let date of dates) {

      const check =
        new Date(date);

      const diff =
        Math.floor(
          (currentDate - check)
          / (1000 * 60 * 60 * 24)
        );

      if (diff === streak) {
        streak++;
      } else {
        break;
      }

    }

    return streak;

  };

  /*
  ========================================
  DERIVED DATA
  ========================================
  */

  const grouped =
    groupByDate(data);

  const dates =
    getMonthDays();

  const streak =
    calculateStreak(grouped);

  const currentSticker =
    STREAK_STICKERS[
      Math.min(
        streak - 1,
        STREAK_STICKERS.length - 1
      )
    ];

  /*
  ========================================
  COMPONENTS
  ========================================
  */

  const LegendItem = ({ color, label }) => (

    <div className="
      flex
      items-center
      gap-2
      min-w-[110px]
    ">
      <div
        className={`
          w-3
          h-3
          rounded
          ${color}
        `}
      />
      {label}
    </div>

  );

  /*
  ========================================
  RENDER
  ========================================
  */

  return (

    <div className="
     relative
      bg-gray-800
      p-6
      rounded-xl
      mt-6
      w-full
      max-w-[820px]
      mx-auto
    ">

      {/* HEADER */}

      <div className="
        flex
        items-center
        justify-between
        mb-4
      ">

         {/* НАЗАД (в прошлое) */}
 <button
    onClick={() =>
      setCurrentMonthOffset(prev =>
        Math.min(prev + 1, 12)
      )
    }
    className="
  absolute
  left-2
  top-6
  px-3 py-1
  bg-gray-700
  rounded-lg
  hover:bg-gray-600
  "
  >
    ←
  </button>

  {/* ЦЕНТР */}
  <div className="
   mx-auto
    flex
    items-center
    gap-3
  ">

    <div className="
      text-lg
      font-semibold
      capitalize
      whitespace-nowrap
    ">
      {getMonthTitle()}
    </div>

    <div className="
      flex
      items-center
      gap-2
      text-sm
      text-gray-300
    ">
      <span className="text-xl">
        {currentSticker}
      </span>
      {streak} днів
    </div>

  </div>

  {/* → ВПЕРЁД */}
  <button
    onClick={() =>
      setCurrentMonthOffset(prev =>
        Math.max(prev - 1, -3)
      )
    }
    className="
  absolute
  right-2
  top-6
  px-3 py-1
  bg-gray-700
  rounded-lg
  hover:bg-gray-600
 "
  >
    →
  </button>

        <div className="
          flex
          items-center
          gap-3
        ">



        </div>

      </div>

      <div className="w-fit mx-auto">

      {/* DAYS OF WEEK */}

      <div className="
        grid
        grid-cols-7
        gap-3
        mb-2
        text-sm
        font-medium
      ">

        {DAYS_OF_WEEK.map(
          (day, index) => (

            <div
              key={day}
              className={`
                text-center
                ${index === todayIndex
                  ? "text-blue-400 font-semibold"
                  : "text-gray-400"
                }
              `}
            >
              {day}
            </div>

        ))}

      </div>

      {/* CALENDAR */}

      <div className="
        grid
        grid-cols-7
        gap-2
        w-fit
        mx-auto
      ">

        {dates.map(date => {

          const periods =
            normalizePeriods(
              grouped[date] || {}
            );

          const lastMood =
            getLastMood(periods);

          const isToday =
            date === today;

          return (

            <div
              key={date}
              onMouseEnter={() =>
                setHoveredDate(date)
              }
              onMouseLeave={() =>
                setHoveredDate(null)
              }
              className={`
                relative
                w-10
                h-10
                sm:w-11
                sm:h-11
                md:w-12
                md:h-12
                rounded-lg
                flex
                items-center
                justify-center
                text-xs
                text-white
                transition
                hover:scale-110
                cursor-pointer
                ${MOOD_COLORS[lastMood] || "bg-gray-600"}
                ${isToday
                  ? "ring-2 ring-blue-500"
                  : ""
                }
              `}
            >

              {new Date(date)
                .toLocaleDateString(
                  "uk-UA",
                  {
                    day: "numeric",
                    month: "short"
                  }
                )}

              {hoveredDate === date && (

                <div className="
                  absolute
                  bottom-14
                  left-1/2
                  -translate-x-1/2
                  bg-gray-900
                  text-white
                  text-xs
                  px-3
                  py-2
                  rounded-lg
                  shadow-lg
                  border
                  border-gray-700
                  z-50
                  whitespace-nowrap
                ">

                  <div className="
                    font-semibold
                    mb-1
                  ">
                    {new Date(date)
                      .toLocaleDateString("uk-UA")}
                  </div>

                  🌅 Ранок: {periods["ранок"] || "-"}  
                  <br />
                  ☀️ День: {periods["день"] || "-"}  
                  <br />
                  🌙 Вечір: {periods["вечір"] || "-"}

                </div>

              )}

            </div>

          );

        })}

      </div>

      </div> {/* END CALENDAR WRAPPER */}

      {/* LEGEND */}

<div className="mt-8">

  <div className="
    text-sm
    text-gray-400
    mb-4
    text-center
  ">
    Легенда настрою
  </div>

  <div className="
    flex
    flex-wrap
    justify-center
    gap-x-6
    gap-y-3
    text-sm
    max-w-[520px]
    mx-auto
  ">

    <LegendItem
      color="bg-green-500"
      label="Спокій"
    />

    <LegendItem
      color="bg-emerald-400"
      label="Радість"
    />

    <LegendItem
      color="bg-blue-500"
      label="Мотивація"
    />

    <LegendItem
      color="bg-yellow-400"
      label="Напруження"
    />

    <LegendItem
      color="bg-red-500"
      label="Тривога"
    />

    <LegendItem
      color="bg-gray-500"
      label="Втома"
    />

  </div>

</div>

    </div>

  );

}

export default MoodHeatmap;