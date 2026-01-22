import { useEffect } from "react";
import useGame from "../hooks/useGame"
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
        resetGame,
    } = useGame();

    // Handle Tab key to reload the game
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Tab') {
                event.preventDefault();
                resetGame();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [resetGame])

    const handleReload = () => {
        resetGame();
    };

  return (
    <div className="min-h-screen bg-secondary py-8 px-4">
      <div className="w-full max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
            <h3 className="text-xl sm:text-2xl md:text-3xl text-white font-semibold mb-4 px-2">
                Type The Given Word Within <span className="text-green-400">{currentLevel}</span> Seconds:
            </h3>
        </div>
        
        <WordDisplay 
            word={currentWord}
            inputValue={inputValue}
            message={message}
            onInputChange={handleInputChange}
        />

        <GameStats timeLeft={timeLeft} score={score} />

        <Instructions />

        <DifficultyButtons onChangeLevel={changeLevel} />

        <button
            id="reloadButton"
            onClick={handleReload}
            className="mt-6 w-full sm:hidden px-6 py-4 bg-primary hover:bg-blue-800 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-105 duration-200 active:scale-95"
        >
            Reload Game
        </button>
      </div>
    </div>
  )
}

export default Home
