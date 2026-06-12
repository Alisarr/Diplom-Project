import { tests } from "../data/testsData";
const completedTests = [1, 3, 5];

function TestsPage() {

  return (

    <div className="
      flex-1
      bg-gray-900
      text-white
      overflow-y-auto
    ">

      <div className="
        max-w-[1100px]
        mx-auto
        p-6
        space-y-10
      ">

        <div className="
          text-2xl
          font-semibold
        ">
          Психологічні тести
        </div>

        <div className="
         bg-gray-800
         p-4
         rounded-xl
         flex
         items-center
         justify-between
         ">

         <div className="text-sm text-gray-400">
         Пройдено тестів

        </div>

      <div className="
       w-full
       h-2
       bg-gray-700
       rounded-full
       overflow-hidden
       ">

       <div
       className="
        h-full
        bg-blue-500
        transition-all
        duration-500
        "
       style={{
        width: `${
        (completedTests.length / tests.length) * 100
         }%`
        }}
       />

      </div>

  <div className="text-lg font-semibold">
    {completedTests.length} / {tests.length}
  </div>

</div>

        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-3
          gap-6
        ">

          {tests.map(test => (

            <TestCard
              key={test.id}
              test={test}
            />

          ))}

        </div>

      </div>

    </div>

  );

}

/* ---------- TEST CARD COMPONENT ---------- */

function TestCard({ test }) {

  const isCompleted =
  completedTests.includes(test.id);

  return (

    <div className="
      bg-gray-800
      p-5
      rounded-xl
      transition
      duration-300
      hover:bg-gray-700
      hover:scale-105
      cursor-pointer
      group
      animate-fade-in
    ">

      <div className="
        text-lg
        font-semibold
        mb-1
      ">
        {test.title}
      </div>

    {isCompleted && (

      <div className="
       inline-block
       bg-green-600
       text-white
       text-xs
       px-2
       py-1
       rounded-full
       mb-2
       ">
       ✔ Пройдено
      </div>

    )}

      <div className="
        text-sm
        text-gray-400
        mb-3
      ">
        {test.short}
      </div>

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
          ⏱ {test.duration} • {test.questions} питань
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

export default TestsPage;