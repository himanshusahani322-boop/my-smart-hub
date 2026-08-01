import React from 'react';

const FILTERS = ['All', 'Unread']; // 'Groups' and 'Archived' can be added later

const ChatFilter = ({ currentFilter, setFilter }: { currentFilter: string, setFilter: (filter: string) => void }) => {
  return (
    <div className="flex space-x-2 mt-4">
      {FILTERS.map(filter => (
        <button
          key={filter}
          onClick={() => setFilter(filter)}
          aria-pressed={currentFilter === filter}
          className={`px-3 py-1 text-sm font-medium rounded-full ${
            currentFilter === filter
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default React.memo(ChatFilter);
