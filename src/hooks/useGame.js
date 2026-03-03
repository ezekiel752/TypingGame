import { useCallback, useEffect, useState, useRef } from "react";
import { wordList, LEVELS } from "../constants/gameConfig";

const useGame = () => {
  const [currentLevel, setCurrentLevel] = useState(LEVELS.beginner);
  const [timeLeft, setTimeLeft] = useState(LEVELS.beginner);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [currentWord, setCurrentWord] = useState("");
  const [message, setMessage] = useState("");
  const [inputValue, setInputValue] = useState("");

  const inputRef = useRef(null);
  const previousWordRef = useRef("");
  const messageTimeoutRef = useRef(null);

  // Get Random Word (avoiding consecutive repeats)
  const getRandomWord = useCallback(() => {
    let randomIndex;
    let randomWord;

    // Keep generating until we get a different word than the previous one
    do {
      randomIndex = Math.floor(Math.random() * wordList.length);
      randomWord = wordList[randomIndex];
    } while (randomWord === previousWordRef.current && wordList.length > 1);

    previousWordRef.current = randomWord;
    return randomWord;
  }, []);

  // Show New Word
  const showNewWord = useCallback(() => {
    setCurrentWord(getRandomWord());
  }, [getRandomWord]);

  // Initialize Game
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    showNewWord();
    setIsPlaying(false);
    setHasStarted(false);
  }, [showNewWord]);

  // Auto-focus input when game becomes active
  useEffect(() => {
    if (isActive && inputRef.current) {
      // Delay ensures the input is rendered, enabled, and DOM is updated before focusing
      const timeoutId = setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      return () => clearTimeout(timeoutId);
    }
  }, [isActive]);

  // Countdown Timer
  useEffect(() => {
    if (!isPlaying || !isActive) return;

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
  }, [isPlaying, isActive]);

  // Check game over
  useEffect(() => {
    if (!isPlaying && timeLeft === 0 && score >= 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMessage("Game Over!!!");
      setScore(-1);
    }
  }, [isPlaying, timeLeft, score]);

  // Handle Input Change
  const handleInputChange = (value) => {
    if (!isActive) return;

    if (value.length > currentWord.length) return;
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

      if (messageTimeoutRef.current) clearTimeout(messageTimeoutRef.current);
      messageTimeoutRef.current = setTimeout(() => setMessage(""), 1500);
    } else if (value.length === currentWord.length && value !== currentWord) {
      setMessage("Wrong! Try Again.");
      if (messageTimeoutRef.current) clearTimeout(messageTimeoutRef.current);
      messageTimeoutRef.current = setTimeout(() => setMessage(""), 1500);
    }
  };

  // Activate the game
  const startGame = () => {
    if (messageTimeoutRef.current) clearTimeout(messageTimeoutRef.current);
    setIsActive(true);
    setHasStarted(false);
    setIsPlaying(false);
    setTimeLeft(currentLevel);
    setInputValue("");
    setMessage("Game Started! Type the word.");
    showNewWord();
    messageTimeoutRef.current = setTimeout(() => setMessage(""), 1500);
  };

  // Change Level
  const changeLevel = (level) => {
    if (messageTimeoutRef.current) clearTimeout(messageTimeoutRef.current);
    const newLevel = LEVELS[level];
    setCurrentLevel(newLevel);
    setTimeLeft(newLevel);
    setScore(0);
    setInputValue("");
    setMessage(`Difficulty set to ${level.toUpperCase()}!`);
    setIsActive(false);
    setIsPlaying(false);
    setHasStarted(false);
    showNewWord();

    messageTimeoutRef.current = setTimeout(() => setMessage(""), 2000);
  };

  // Reset game
  const resetGame = () => {
    if (messageTimeoutRef.current) clearTimeout(messageTimeoutRef.current);
    setScore(0);
    setTimeLeft(currentLevel);
    setInputValue("");
    setMessage("");
    setIsPlaying(true);
    setHasStarted(false);
    setIsActive(false);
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
    startGame,
    isActive,
    inputRef,
  };
};

export default useGame;
