import React from 'react';

const CompletenessProgress = ({ score }) => {
  const normalizedScore = Math.max(0, Math.min(100, score || 0));
  
  // Determine color based on score
  let colorClass = 'bg-red-500'; // Need much more info
  if (normalizedScore >= 50) colorClass = 'bg-yellow-500'; // Okay
  if (normalizedScore >= 80) colorClass = 'bg-green-500'; // Great
  if (normalizedScore === 100) colorClass = 'bg-blue-500'; // Perfect

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs font-medium text-gray-700">Profile Completeness</span>
        <span className="text-xs font-semibold text-gray-900">{normalizedScore}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div 
          className={`h-2.5 rounded-full transition-all duration-500 ${colorClass}`} 
          style={{ width: `${normalizedScore}%` }}
        ></div>
      </div>
    </div>
  );
};

export default CompletenessProgress;
