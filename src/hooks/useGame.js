import { useCallback, useEffect, useState } from "react";

const levels = {
    beginner: 10,
    easy: 7,
    medium: 5,
    hard: 3
}

const wordList = [
  "hat",
  "curous",
  "great",
  "analyze",
  "think",
  "another",
  "about",
  "used",
  "basic",
  "triumph",
  "vigorous",
  "thing",
  "master",
  "developer",
  "definition",
  "nutrition",
  "laughter",
  "siblings",
  "horrendous",
  "encounter",
  "space",
  "symptom",
  "establishment",
  "echo",
  "revolver",
  "Astonishing",
  "Because",
  "through",
  "against",
  "again",
];

const useGame = () => {
    const [currentLevel, setCurrentLevel] = useState(levels.beginner);
    const [timeLeft, setTimeLeft] = useState(levels.beginner);
    const [score, setScore] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [hasStarted, setHasStarted] = useState(false);
    const [currentWord, setCurrentWord] = useState("");
    const [message, setMessage] = useState("");
    const [inputValue, setInputValue] = useState("");

    // Get Random Word
    const getRandomWord = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * wordList.length);
    return wordList[randomIndex];
    }, []);

    // Show New Word
    const showNewWord = useCallback(() => {
        setCurrentWord(getRandomWord());
    }, [getRandomWord]);

    // Initialize Game
    useEffect(() => {
        showNewWord();
        setIsPlaying(false);
        setHasStarted(false);
    }, [showNewWord]);

    // Countdown Timer
    useEffect(() => {
        if (!isPlaying) return;
        
        const timer = setInterval(() => {
            setTimeLeft((prevTime) => {
                if (prevTime <= 1) {
                    setIsPlaying(false);
                    return 0;
                }
                return prevTime - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [isPlaying]);

    // Check game over
    useEffect(() => {
        if (!isPlaying && timeLeft === 0 && score >= 0) {
            setMessage("Game Over!!!");
            setScore(-1);
        }
    }, [isPlaying, timeLeft, score]);

    // Handle Input Change
    const handleInputChange = (value) => {
        setInputValue(value);

        // Start the game on first input
        if (!hasStarted && value.length > 0) {
            setIsPlaying(true);
            setHasStarted(true);
        }

        if (value === currentWord) {
            setMessage("Correct!!!");
            setScore((prevScore) => Math.max(0, prevScore + 1));
            setTimeLeft(currentLevel + 1);
            showNewWord();
            setInputValue("");
            setIsPlaying(true);
            setHasStarted(false);

            setTimeout(() => setMessage(''), 1500);
        }
    };


    // Change Level
    const changeLevel = (level) => {
        const newLevel = levels[level];
        setCurrentLevel(newLevel);
        setTimeLeft(newLevel);
        setScore(0);
        setInputValue("");
        setMessage(`Difficulty set to ${level.toUpperCase()}! Start typing to begin.`);
        setIsPlaying(false);
        setHasStarted(false);
        showNewWord();

        setTimeout(() => setMessage(''), 2000);
    };

    // Reset game
    const resetGame = () => {
        setScore(0);
        setTimeLeft(currentLevel);
        setInputValue("");
        setMessage("");
        setIsPlaying(true);
        setHasStarted(false);
        showNewWord();
    };

  return {
    currentLevel,
    timeLeft,
    score: Math.max(0, score),
    isPlaying,
    currentWord,
    message,
    inputValue,
    handleInputChange,
    changeLevel,
    resetGame,
  }
}

export default useGame
