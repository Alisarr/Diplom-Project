function MoodDistribution({
  moodDistribution
}) {

  return (

    <div>

      <div className="
        text-lg
        font-semibold
        mb-4
      ">
        Розподіл настроїв
      </div>

      <div className="
        grid
        grid-cols-2
        sm:grid-cols-3
        xl:grid-cols-6
        gap-4
      ">

        {Object.entries(
          moodDistribution
        ).map(([mood, count]) => (

          <div
            key={mood}
            className="
              bg-gray-800
              p-4
              rounded-xl
              text-center
            "
          >

            <div className="
              text-sm
              text-gray-400
            ">
              {mood}
            </div>

            <div className="
              text-xl
              font-bold
            ">
              {count}
            </div>

          </div>

        ))}

      </div>

    </div>

  );

}

export default MoodDistribution;