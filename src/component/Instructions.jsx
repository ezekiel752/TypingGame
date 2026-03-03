const Instructions = () => {
  return (
    <div className="bg-white/5 rounded-2xl p-6 sm:p-8 mb-8 shadow-xl border border-white/10">
      <h4 className="text-xl sm:text-2xl font-bold text-primary mb-4">
        Instructions
      </h4>
      <div className="space-y-3 text-gray-300">
        <p className="text-sm sm:text-base leading-relaxed">
          Click <span className="text-green-400">Start</span> to begin. Type
          each word within the time limit to score points.
        </p>
        <p className="text-sm sm:text-base leading-relaxed">
          When time runs out, click{" "}
          <span className="text-green-400">Reload Game</span> to play again. You
          can change difficulty levels anytime.
        </p>
      </div>
    </div>
  );
};

export default Instructions;
