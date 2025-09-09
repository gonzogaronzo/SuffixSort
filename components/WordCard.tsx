import React from 'react';
import type { Word } from '../types';

interface WordCardProps {
  word: Word;
  onDragStart: (word: Word) => void;
  feedback: 'correct' | 'incorrect' | null;
}

const WordCard: React.FC<WordCardProps> = ({ word, onDragStart, feedback }) => {
  const feedbackClasses = {
    correct: 'animate-ping bg-green-500',
    incorrect: 'animate-shake bg-red-500',
  };

  const baseClasses = "flex items-center justify-center h-16 p-2 rounded-lg shadow-md cursor-grab transition-all duration-300 active:cursor-grabbing";
  const colorClasses = "bg-white text-slate-800 hover:bg-sky-100 hover:shadow-lg";

  let finalClasses = `${baseClasses} ${colorClasses}`;
  if (feedback === 'incorrect') {
    finalClasses = `${baseClasses} bg-red-200 text-red-800 border-2 border-red-500 animate-shake`;
  }
  
  return (
    <div
      draggable
      onDragStart={() => onDragStart(word)}
      className={finalClasses}
      style={{ transform: `rotate(${(word.id % 2 === 0 ? 1 : -1) * (word.id % 5)}deg)` }}
    >
      <span className="text-xl font-semibold select-none">{word.text}</span>
       <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default WordCard;
