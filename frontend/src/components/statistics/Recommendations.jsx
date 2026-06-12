function Recommendations({
  recommendations
}) {

  return (

    <div>

      <div className="
        text-lg
        font-semibold
        mb-4
      ">
        💡 Рекомендації для вас
      </div>

      <div className="
        bg-gray-800
        p-5
        rounded-xl
        space-y-3
      ">

        {recommendations.map(
          (rec, index) => (

          <div
            key={index}
            className="
              text-sm
              text-gray-300
              flex
              items-start
              gap-2
            "
          >

            <span className="
              text-blue-400
              mt-[2px]
            ">
              •
            </span>

            {rec}

          </div>

        ))}

      </div>

    </div>

  );

}

export default Recommendations;