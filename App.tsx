import React, { useState, useCallback, useEffect } from 'react';
import { INITIAL_WORDS } from './constants';
import type { Word, SuffixType } from './types';
import WordCard from './components/WordCard';
import DropZone from './components/DropZone';

const App: React.FC = () => {
  const [unplacedWords, setUnplacedWords] = useState<Word[]>(INITIAL_WORDS);
  const [sPlacedWords, setSPlacedWords] = useState<Word[]>([]);
  const [esPlacedWords, setEsPlacedWords] = useState<Word[]>([]);
  const [draggedWord, setDraggedWord] = useState<Word | null>(null);
  const [feedback, setFeedback] = useState<{ wordId: number; status: 'correct' | 'incorrect' } | null>(null);
  const [notification, setNotification] = useState<string>('');

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => {
      setNotification('');
    }, 3000);
  };

  useEffect(() => {
    try {
      const savedStateJSON = localStorage.getItem('suffixSortGameState');
      if (savedStateJSON) {
        const savedState = JSON.parse(savedStateJSON);
        if (savedState.unplacedWords && savedState.sPlacedWords && savedState.esPlacedWords) {
            setUnplacedWords(savedState.unplacedWords);
            setSPlacedWords(savedState.sPlacedWords);
            setEsPlacedWords(savedState.esPlacedWords);
            showNotification('Saved game loaded!');
        }
      }
    } catch (error) {
        console.error("Could not load game state from local storage.", error);
        localStorage.removeItem('suffixSortGameState');
    }
  }, []);

  const handleDragStart = useCallback((word: Word) => {
    setDraggedWord(word);
  }, []);

  const handleDrop = useCallback((targetSuffix: SuffixType) => {
    if (!draggedWord) return;

    if (draggedWord.correctSuffix === targetSuffix) {
      setFeedback({ wordId: draggedWord.id, status: 'correct' });
      setUnplacedWords(prev => prev.filter(w => w.id !== draggedWord.id));
      if (targetSuffix === 's') {
        setSPlacedWords(prev => [...prev, draggedWord]);
      } else {
        setEsPlacedWords(prev => [...prev, draggedWord]);
      }
    } else {
      setFeedback({ wordId: draggedWord.id, status: 'incorrect' });
    }

    setTimeout(() => setFeedback(null), 1000);
    setDraggedWord(null);
  }, [draggedWord]);

  const handleSave = () => {
    const gameState = {
        unplacedWords,
        sPlacedWords,
        esPlacedWords,
    };
    localStorage.setItem('suffixSortGameState', JSON.stringify(gameState));
    showNotification('Game Saved!');
  };

  const handleReset = () => {
    setUnplacedWords(INITIAL_WORDS);
    setSPlacedWords([]);
    setEsPlacedWords([]);
    setDraggedWord(null);
    setFeedback(null);
    localStorage.removeItem('suffixSortGameState');
    showNotification('Game Reset!');
  };
  
  const allWordsPlaced = unplacedWords.length === 0;

  return (
    <div className="min-h-screen bg-sky-100 font-sans p-4 sm:p-8 flex flex-col items-center">
      <header className="w-full max-w-6xl text-center mb-6">
        <h1 className="text-4xl sm:text-5xl font-bold text-sky-800">
          Suffix Sort!
        </h1>
        <p className="text-lg text-sky-600 mt-2">
          Drag the word to the correct plural ending: <span className="font-bold">-s</span> or <span className="font-bold">-es</span>.
        </p>
      </header>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-8 flex-grow">
        <div className="lg:col-span-1 bg-white/70 rounded-2xl shadow-lg p-6 flex flex-col">
          <h2 className="text-2xl font-bold text-center text-slate-700 mb-4 border-b-2 border-slate-200 pb-2">Word Pile</h2>
          {allWordsPlaced ? (
            <div className="flex-grow flex flex-col items-center justify-center text-center p-4 bg-green-100 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-green-500 mb-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <h3 className="text-2xl font-bold text-green-800">Great Job!</h3>
                <p className="text-green-700 mt-1">You've sorted all the words!</p>
                <button
                    onClick={handleReset}
                    className="mt-6 bg-sky-600 text-white font-bold py-2 px-6 rounded-full hover:bg-sky-700 transition-colors duration-300 shadow-md"
                >
                    Play Again
                </button>
            </div>
          ) : (
            <div className="flex-grow grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-4 content-start">
              {unplacedWords.map(word => (
                <WordCard 
                  key={word.id} 
                  word={word} 
                  onDragStart={handleDragStart} 
                  feedback={feedback?.wordId === word.id ? feedback.status : null}
                />
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
          <DropZone suffix="s" words={sPlacedWords} onDrop={handleDrop} />
          <DropZone suffix="es" words={esPlacedWords} onDrop={handleDrop} />
        </div>
      </div>
      
      {!allWordsPlaced && (
        <footer className="w-full max-w-6xl text-center mt-6 flex justify-center items-center gap-4">
            <button
                onClick={handleSave}
                className="bg-sky-600 text-white font-semibold py-2 px-5 rounded-lg hover:bg-sky-700 transition-colors duration-200 shadow-md"
                aria-label="Save current game progress"
            >
                Save Game
            </button>
            <button
                onClick={handleReset}
                className="bg-gray-200 text-gray-700 font-semibold py-2 px-5 rounded-lg hover:bg-gray-300 transition-colors duration-200"
                aria-label="Reset game to initial state"
            >
                Reset Game
            </button>
        </footer>
      )}

      {notification && (
        <div role="status" aria-live="polite" className="fixed bottom-5 right-5 bg-gray-800 text-white py-2 px-4 rounded-lg shadow-lg animate-fade-in-out z-50">
            {notification}
        </div>
      )}
      <style>{`
        @keyframes fade-in-out {
          0% { opacity: 0; transform: translateY(20px); }
          10% { opacity: 1; transform: translateY(0); }
          90% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(20px); }
        }
        .animate-fade-in-out {
          animation: fade-in-out 3s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;