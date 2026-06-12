function TestCard({ test }) {

  return (

    <div className="
      bg-gray-800
      p-4 sm:p-5
      rounded-xl
      transition
      duration-300
      hover:bg-gray-700
      hover:scale-105
      cursor-pointer
      group
      relative
      overflow-hidden
    ">

      {/* Title */}

      <div className="
        text-lg
        font-semibold
        mb-1
      ">
        {test.title}
      </div>

      {/* Short */}

      <div className="
        text-sm
        text-gray-400
        mb-3
      ">
        {test.short}
      </div>

      {/* Hidden content */}

      <div className="
        max-h-0
        opacity-0
        group-hover:max-h-40
        group-hover:opacity-100
        transition-all
        duration-300
        overflow-hidden
      ">

        <div className="
          text-sm
          text-gray-300
          mb-3
        ">
          {test.description}
        </div>

        <div className="
          text-xs
          text-gray-400
          mb-3
        ">
          ⏱ {test.duration}  
          •  
          {test.questions} питань
        </div>

        <a
          href={test.link}
          target="_blank"
          className="
            inline-block
            bg-blue-600
            px-3
            py-2
            rounded-lg
            text-sm
            hover:bg-blue-500
            transition
          "
        >
          Пройти тест
        </a>

      </div>

    </div>

  );

}