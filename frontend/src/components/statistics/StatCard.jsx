function StatCard({
  title,
  value
}) {

  return (

    <div className="
      bg-gray-800
      p-5
      rounded-xl
      text-center
      shadow
      transition
    ">

      <div className="
        text-sm
        text-gray-400
        mb-2
      ">
        {title}
      </div>

      <div className="
        text-2xl
        font-bold
      ">
        {value}
      </div>

      

    </div>

  );

}

export default StatCard;