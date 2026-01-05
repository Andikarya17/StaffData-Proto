
import React from 'react';

interface StatControlProps {
  label: string;
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  labelPosition?: 'left' | 'right';
}

const StatControl: React.FC<StatControlProps> = ({ label, value, onIncrement, onDecrement, labelPosition = 'left' }) => {
  const controls = (
    <div className="flex items-center gap-0 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-gray-800 shadow-sm">
      <button 
        onClick={onIncrement}
        className="w-10 h-10 flex items-center justify-center text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 border-r border-gray-100 dark:border-gray-700 transition-colors"
      >
        <span className="material-icons text-lg font-bold">add</span>
      </button>
      
      <div className="w-12 h-10 flex items-center justify-center bg-white dark:bg-gray-800">
        <span className="text-base font-bold text-gray-900 dark:text-white">
          {value}
        </span>
      </div>

      <button 
        onClick={onDecrement}
        className="w-10 h-10 flex items-center justify-center text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 border-l border-gray-100 dark:border-gray-700 transition-colors"
      >
        <span className="material-icons text-lg font-bold">remove</span>
      </button>
    </div>
  );

  return (
    <div className={`flex items-center gap-4 h-12 ${labelPosition === 'right' ? 'flex-row-reverse justify-end' : 'justify-between'}`}>
      <span className="text-xs font-bold text-gray-500 dark:text-gray-400 tracking-wider uppercase min-w-[80px]">
        {label}
      </span>
      {controls}
    </div>
  );
};

export default StatControl;
