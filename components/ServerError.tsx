
import React from 'react';

interface ServerErrorProps {
  message: string;
}

const ServerError: React.FC<ServerErrorProps> = ({ message }) => {
  return (
    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg shadow-md" role="alert">
      <p className="font-bold">Error</p>
      <p>{message}</p>
    </div>
  );
};

export default ServerError;
