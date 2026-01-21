const GameStats = ({ timeLeft, score}) => {
  return (
    <div className="grid grid-cols-2 gap-4 mb-8">
      <div className="bg-white/5 rounded-xl p-4 sm:p-6 text-center border border-white/10 shadow-lg">
        <p className="text-sm sm:text-base text-gray-300 mb-2">Time Left:</p>
        <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">
          {timeLeft}
        </span>
      </div>
      <div className="bg-white/5 rounded-xl p-4 sm:p-6 text-center border border-white/10 shadow-lg">
        <p className="text-sm sm:text-base text-gray-300 mb-2">Score:</p>
        <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-400">
          {score}
        </span>
      </div>
    </div>
  );
}

export default GameStats
