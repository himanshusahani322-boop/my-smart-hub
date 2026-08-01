import React from 'react';

const DateSeparator = ({ date }: { date: string }) => {
  return (
    <div className="flex justify-center my-4">
      <div className="px-3 py-1 text-xs font-medium text-gray-500 bg-gray-200 rounded-full">
        {date}
      </div>
    </div>
  );
};

export default React.memo(DateSeparator);
