import astra from "../../assets/astra.png";

function TypingIndicator() {
  return (
    <div className="flex items-center gap-3">

 <img
  src={astra}
  alt="Astra"
  className="
    w-14
    h-14
    rounded-full
    object-cover
    animate-pulse
    shadow-lg
    flex-shrink-0
  "
  style={{
    transform: "rotate(0deg)"
  }}
/>

      <div className="text-gray-400 text-sm animate-pulse">
        Astra думає...
      </div>

    </div>
  );
}

export default TypingIndicator;