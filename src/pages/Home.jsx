import { useEffect } from "react";
import useGame from "../hooks/useGame";
import WordDisplay from "../component/WordDisplay";
import GameStats from "../component/GameStats";
import Instructions from "../component/Instructions";
import DifficultyButtons from "../component/DifficultyButtons";

const Home = () => {
  const {
    currentLevel,
    timeLeft,
    score,
    currentWord,
    message,
    inputValue,
    handleInputChange,
    changeLevel,
    startGame,
    isActive,
    inputRef,
  } = useGame();

  // Handle Tab key to start the game
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        if (!isActive) startGame();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [startGame, isActive]);

  return (
    <div className="min-h-screen bg-secondary py-8 px-4">
      <div className="w-full max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h3 className="text-xl sm:text-2xl md:text-3xl text-white font-semibold mb-4 px-2">
            Type The Given Word Within{" "}
            <span className="text-green-400">{currentLevel}</span> Seconds:
          </h3>
        </div>

        <WordDisplay
          word={currentWord}
          inputValue={inputValue}
          message={message}
          onInputChange={handleInputChange}
          isActive={isActive}
          inputRef={inputRef}
        />

        {!isActive && (
          <button
            onClick={() => {
              startGame();
            }}
            className="my-6 w-full px-6 py-4 bg-primary hover:bg-primary text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-105 duration-200 active:scale-95"
          >
            Start
          </button>
        )}

        <GameStats timeLeft={timeLeft} score={score} />

        {message.includes("Game Over") && (
          <button
            onClick={() => startGame()}
            className="my-6 w-full px-6 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-105 duration-200 active:scale-95"
          >
            Reload Game
          </button>
        )}

        <Instructions />

        <DifficultyButtons onChangeLevel={changeLevel} />
      </div>
    </div>
  );
};

export default Home;
