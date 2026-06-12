function NavItem({
  icon,
  label,
  active,
  onClick
}) {

  return (

    <button
      onClick={onClick}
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
          active
            ? "bg-gray-800"
            : "hover:bg-gray-800"
        }
      `}
    >

      <div className="
        w-9
        h-9
        flex
        items-center
        justify-center
      ">

        <img
          src={icon}
          alt={label}
          className={`
            object-contain

            ${
              label === "Статистика"
                ? "w-9 h-9 scale-150"
                : "w-8 h-8"
            }
          `}
        />

      </div>

      <span className="
        text-sm
        font-medium
      ">
        {label}
      </span>

    </button>

  );

}

export default NavItem;