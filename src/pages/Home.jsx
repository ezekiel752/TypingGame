const Home = () => {
  return (
    <div className="min-h-screen bg-secondary py-8 px-4">
      <div className="w-full max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h3 className="text-xl sm:text-2xl md:text-3xl text-white font-semibold mb-4 px-2">
            Type The Given Word Within <span className="text-green-400">5</span>{" "}
            Seconds:
          </h3>
        </div>

        {/* Word Display */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 sm:p-8 mb-6 shadow-xl border border-white/10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-white mb-6 break-words">
            horrendous
          </h2>

          {/* Input Field */}
          <input
            type="text"
            placeholder="Type here..."
            autoFocus
            className="w-full px-4 py-3 sm:py-4 text-lg sm:text-xl bg-white/10 border-2 border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all"
          />

          {/* Message */}
          <h3
            className="text-xl sm:text-2xl text-center mt-6 text-primary font-semibold min-h-8"
            id="message"
          ></h3>
        </div>

        {/* Info Section */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 text-center border border-white/10 shadow-lg">
            <p className="text-sm sm:text-base text-gray-300 mb-2">
              Time Left:
            </p>
            <span
              id="timing"
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary"
            >
              5
            </span>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 text-center border border-white/10 shadow-lg">
            <p className="text-sm sm:text-base text-gray-300 mb-2">Score:</p>
            <span
              id="scoring"
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-400"
            >
              4
            </span>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 sm:p-8 mb-8 shadow-xl border border-white/10">
          <h4 className="text-xl sm:text-2xl font-bold text-primary mb-4">
            Instructions
          </h4>
          <div className="space-y-3 text-gray-300">
            <p className="text-sm sm:text-base leading-relaxed">
              Type each word in the given amount of seconds to score. To play
              again, just type the current word. Your score will reset.
            </p>
            <p className="text-sm sm:text-base leading-relaxed">
              You can also refresh the page by clicking on your TAB button
            </p>
          </div>
        </div>

        {/* Difficulty Buttons */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-xl border border-white/10">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-center text-white mb-6">
            CHANGE THE LEVEL DIFFICULTY
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <button
              id="hardBtn"
              className="px-4 py-3 sm:py-4 bg-primary hover:bg-primary/80 text-white font-semibold rounded-lg transition-all text-sm sm:text-base shadow-lg hover:shadow-xl transform hover:scale-105 duration-200 active:scale-95"
            >
              World Class
            </button>
            <button
              id="mediumBtn"
              className="px-4 py-3 sm:py-4 bg-primary hover:bg-primary/80 text-white font-semibold rounded-lg transition-all text-sm sm:text-base shadow-lg hover:shadow-xl transform hover:scale-105 duration-200 active:scale-95"
            >
              Professional
            </button>
            <button
              id="easyBtn"
              className="px-4 py-3 sm:py-4 bg-primary hover:bg-primary/80 text-white font-semibold rounded-lg transition-all text-sm sm:text-base shadow-lg hover:shadow-xl transform hover:scale-105 duration-200 active:scale-95"
            >
              Amateur
            </button>
            <button
              id="beginnerButton"
              className="px-4 py-3 sm:py-4 bg-primary hover:bg-primary/80 text-white font-semibold rounded-lg transition-all text-sm sm:text-base shadow-lg hover:shadow-xl transform hover:scale-105 duration-200 active:scale-95"
            >
              Beginner
            </button>
          </div>
        </div>

        {/* Hidden Reload Button */}
        <button id="reloadButton" hidden>
          Reload Tab
        </button>
      </div>
    </div>
  );
};

export default Home;
