function MoodRing({ mood }) {

  const moodColors = {
    "Спокій": "from-green-400 to-green-600",
    "Радість": "from-emerald-400 to-emerald-600",
    "Мотивація": "from-blue-400 to-blue-600",
    "Напруження": "from-yellow-400 to-yellow-600",
    "Тривога": "from-red-400 to-red-600",
    "Втома": "from-gray-400 to-gray-600"
  };

  return (

    <div className="bg-gray-800 p-6 rounded-xl mt-6 flex flex-col items-center">

      <div className="text-lg mb-4">
        Поточний настрій
      </div>

      <div
        className={`
          w-44
          h-44
          rounded-full
          bg-gradient-to-br
          ${moodColors[mood] || "from-gray-500 to-gray-700"}
          shadow-[0_0_30px_rgba(59,130,246,0.7)]
          flex
          items-center
          justify-center
          text-white
          text-xl
          font-semibold
        `}
      >

        {mood || "—"}

      </div>

    </div>

  );

}

export default MoodRing;