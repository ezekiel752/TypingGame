const WordDisplay = ({
  word,
  inputValue,
  message,
  onInputChange,
  isActive,
  inputRef,
}) => {
  const getMessageColor = () => {
    if (message.includes("Correct")) return "text-green-400";
    if (message.includes("Game Over")) return "text-red-400";
    if (message.includes("Difficulty")) return "text-yellow-400";
    return "text-[#5165d4]";
  };

  return (
    <div className="bg-white/5 rounded-2xl p-6 sm:p-8 mb-6 shadow-xl border border-white/10">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-white mb-6 wrap-break-word">
        {word}
      </h2>

      <input
        ref={inputRef}
        type="text"
        placeholder={isActive ? "Type here..." : "Press Start to play"}
        value={inputValue}
        disabled={!isActive}
        onChange={(e) => onInputChange(e.target.value)}
        className={`w-full px-4 py-3 sm:py-4 text-lg sm:text-xl bg-white/10 border-2 border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all ${!isActive && "cursor-not-allowed opacity-50"}`}
      />

      <h3
        className={`text-xl sm:text-2xl text-center mt-6 font-semibold min-h-8 ${getMessageColor()}`}
      >
        {message}
      </h3>
    </div>
  );
};

export default WordDisplay;
