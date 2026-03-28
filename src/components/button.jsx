
import React from 'react';

export function Button({ label, onClick }) {
  return (
    <button 
      className="btn bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-500 transition-colors duration-300" 
      onClick={onClick}
    >
        {label || 'Click Me'}
    </button>
  );
}

