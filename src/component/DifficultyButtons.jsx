const DifficultyButtons = ({ onChangeLevel }) => {
    const difficulties = [
      { id: "hard", label: "World Class", level: "hard" },
      { id: "medium", label: "Professional", level: "medium" },
      { id: "easy", label: "Amateur", level: "easy" },
      { id: "beginner", label: "Beginner", level: "beginner" },
    ];

  return (
    <div className="bg-white/5 rounded-2xl p-6 sm:p-8 shadow-xl border border-white/10">
      <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-center text-white mb-6">
        CHANGE THE LEVEL DIFFICULTY
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {difficulties.map((diff) => (
          <button
            key={diff.id}
            id={`${diff.id}Btn`}
            onClick={() => onChangeLevel(diff.level)}
            className="px-4 py-3 sm:py-4 bg-primary hover:bg-primary/80 text-white font-semibold rounded-lg transition-all text-sm sm:text-base shadow-lg hover:shadow-xl transform hover:scale-105 duration-200 active:scale-95"
          >
            {diff.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default DifficultyButtons
