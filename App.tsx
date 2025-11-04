import React, { useState, useEffect } from 'react';
import { fetchDiscordServerInfo } from './services/discordService';
import type { DiscordInvite } from './types';
import ServerInfoCard from './components/ServerInfoCard';
import SkeletonCard from './components/SkeletonCard';
import ServerError from './components/ServerError';

const App: React.FC = () => {
  const [serverData, setServerData] = useState<DiscordInvite | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getServerInfo = async () => {
      try {
        setIsLoading(true);
        // Simulate a longer load time to showcase skeleton loader
        // await new Promise(resolve => setTimeout(resolve, 2000));
        const data = await fetchDiscordServerInfo();
        setServerData(data);
        setError(null);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('An unknown error occurred.');
        }
        setServerData(null);
      } finally {
        setIsLoading(false);
      }
    };

    getServerInfo();
  }, []);

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-pink-200 via-pink-300 to-rose-400 flex items-center justify-center p-4 font-sans overflow-hidden">
      <div className="relative w-full max-w-md">
        {isLoading && <SkeletonCard />}
        {error && <ServerError message={error} />}
        {serverData && <ServerInfoCard data={serverData} />}
      </div>
    </main>
  );
};

export default App;