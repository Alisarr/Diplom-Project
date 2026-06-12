import { useState, useEffect } from "react";
import MoodRing from "../components/mood/MoodRing";
import MoodHeatmap from "../components/mood/MoodHeatmap";
import { API_URL }
from "../config/api";

function MoodPage() {

  const [selectedMood, setSelectedMood] =
    useState(null);

    const [chartData, setChartData] =
  useState([]);

    const [statusMessage, setStatusMessage] =
  useState("");

   const [isLocked, setIsLocked] =
  useState(false);

  const moods = [
    {
      name: "Спокій",
      color: "bg-green-600"
    },
    {
      name: "Радість",
      color: "bg-emerald-500"
    },
    {
      name: "Мотивація",
      color: "bg-blue-500"
    },
    {
      name: "Напруження",
      color: "bg-yellow-500"
    },
    {
      name: "Тривога",
      color: "bg-red-500"
    },
    {
      name: "Втома",
      color: "bg-gray-500"
    }
  ];

  const handleMoodClick = async (mood) => {

  try {

    const response = await fetch(
      `${API_URL}/mood`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mood: mood.name,
        }),
      }
    );

    const data = await response.json();

    console.log("Mood history:", data);

   if (data.success) {

  setSelectedMood(mood.name);

  setIsLocked(true);

  setStatusMessage(
    `Настрій збережено (${data.period})`
  );

  await fetchMoodHistory();

} else {

      setStatusMessage(
        data.message
      );

    }

  } catch (error) {

    console.error(error);

    setStatusMessage(
      "Помилка збереження"
    );

  }

};

const fetchMoodHistory = async () => {

  try {

    const response = await fetch(
  `${API_URL}/mood/history`,
  {
    cache: "no-store"
  }
);

    const data = await response.json();

   setChartData(data);

if (data.length > 0) {
  setSelectedMood(data[data.length - 1].mood);
}
  } catch (error) {

    console.error(error);

  }

};

useEffect(() => {
  fetchMoodHistory();
}, []);

return (
  <div className="flex-1 bg-gray-900 text-white p-6 overflow-y-auto">

    {/* Заголовок */}

    <div className="text-2xl font-semibold mb-6">
      Самопочуття
    </div>

    {/* Блок настроений */}

    <div className="bg-gray-800 p-6 rounded-xl">

      <div className="text-lg mb-4">
        Як ви себе почуваєте зараз?
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 whitespace-nowrap text-sm">

        {moods.map((mood) => (

          <button
            key={mood.name}
            disabled={isLocked}
            onClick={() =>
              handleMoodClick(mood)
            }
            className={`
              p-4
              rounded-lg
              transition
              ${mood.color}

              ${
                isLocked
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:opacity-90"
              }

              ${
                selectedMood === mood.name
                 ? "scale-105 shadow-lg"
                  : ""
              }
            `}
          >

            {mood.name}

          </button>

        ))}

      </div>

      {statusMessage && (

        <div className="mt-4 text-center">

          <div className="
            inline-block
            px-4
            py-2
            rounded-lg
            bg-gray-700
            text-sm
          ">

            {statusMessage}

          </div>

        </div>

      )}

    </div>

    <MoodRing mood={selectedMood} />

<MoodHeatmap data={chartData} />


  </div>
);
}

export default MoodPage;