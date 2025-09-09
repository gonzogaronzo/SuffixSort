import React, { useState } from 'react';
import type { Word, SuffixType } from '../types';

interface DropZoneProps {
  suffix: SuffixType;
  words: Word[];
  onDrop: (suffix: SuffixType) => void;
}

const DropZone: React.FC<DropZoneProps> = ({ suffix, words, onDrop }) => {
  const [isOver, setIsOver] = useState(false);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOver(false);
    onDrop(suffix);
  };

  const SuffixDisplay: React.FC = () => (
    <div className="absolute top-4 right-4 bg-white/80 text-3xl font-bold text-slate-500 rounded-full w-14 h-14 flex items-center justify-center shadow-inner">
      -{suffix}
    </div>
  );

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative rounded-2xl p-6 transition-all duration-300 ease-in-out ${
        isOver ? 'bg-green-200 scale-105 shadow-2xl' : 'bg-yellow-100 shadow-lg'
      }`}
      style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.8), rgba(255,255,255,0.8)), url("https://www.transparenttextures.com/patterns/notebook.png")'
      }}
    >
      <SuffixDisplay />
      <div className="text-center mb-4">
        <h3 className="text-2xl font-bold text-yellow-900">Add "-{suffix}"</h3>
        <p className="text-sm text-yellow-800/80">
          {suffix === 'es' ? 'For words ending in s, x, z, ch, sh' : 'For most other words'}
        </p>
      </div>
      <div className="mt-4 bg-white/50 rounded-lg p-4 min-h-[200px] flex-grow grid grid-cols-2 sm:grid-cols-3 gap-3 content-start">
        {words.length === 0 && !isOver && (
            <div className="col-span-full h-full flex items-center justify-center">
                <p className="text-slate-500">Drop words here!</p>
            </div>
        )}
        {words.map(word => (
          <div key={word.id} className="bg-green-600 text-white font-bold text-lg rounded-md px-3 py-2 text-center shadow">
            {word.text}{suffix}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DropZone;
