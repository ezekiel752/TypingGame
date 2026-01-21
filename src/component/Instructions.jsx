const Instructions = () => {
  return (
    <div className="bg-white/5 rounded-2xl p-6 sm:p-8 mb-8 shadow-xl border border-white/10">
      <h4 className="text-xl sm:text-2xl font-bold text-primary mb-4">
        Instructions
      </h4>
      <div className="space-y-3 text-gray-300">
        <p className="text-sm sm:text-base leading-relaxed">
          Type each word in the given amount of seconds to score. To play again,
          just type the current word. Your score will reset.
        </p>
        <p className="text-sm sm:text-base leading-relaxed">
          You can also refresh the page by clicking on your TAB button
        </p>
      </div>
    </div>
  );
}

export default Instructions
