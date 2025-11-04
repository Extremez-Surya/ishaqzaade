import React, { useState, useEffect } from 'react';
import type { DiscordInvite } from '../types';
import DiscordIcon from './icons/DiscordIcon';

const useCountUp = (end: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const endValue = end;
    if (start === endValue) {
        setCount(endValue);
        return;
    };

    const totalFrames = duration / (1000 / 60);
    const increment = endValue / totalFrames;

    const counter = () => {
      start += increment;
      if (start < endValue) {
        setCount(Math.ceil(start));
        requestAnimationFrame(counter);
      } else {
        setCount(endValue);
      }
    };
    
    requestAnimationFrame(counter);

  }, [end, duration]);

  return count;
};

interface ServerInfoCardProps {
  data: DiscordInvite;
}

const ServerInfoCard: React.FC<ServerInfoCardProps> = ({ data }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showMoreInfo, setShowMoreInfo] = useState(false);
  const onlineMembers = useCountUp(data.approximate_presence_count);
  const totalMembers = useCountUp(data.approximate_member_count);

  useEffect(() => {
    // Trigger animation after component mounts
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const { guild } = data;
  const iconUrl = guild.icon ? `https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.webp?size=128` : 'https://picsum.photos/128/128';
  const bannerUrl = guild.banner ? `https://cdn.discordapp.com/banners/${guild.id}/${guild.banner}.webp?size=1024` : 'https://picsum.photos/400/150';

  return (
    <div 
      className={`
        transform transition-all duration-1000 ease-out
        ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
        bg-white/30 backdrop-blur-xl rounded-2xl shadow-2xl shadow-pink-500/20 overflow-hidden border border-white/20
      `}
    >
      <div className="relative h-36 bg-pink-300">
        <img src={bannerUrl} alt={`${guild.name} banner`} className="w-full h-full object-cover" />
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-24 h-24">
          <img 
            src={iconUrl} 
            alt={`${guild.name} icon`} 
            className="w-full h-full rounded-full object-cover border-4 border-white/50 shadow-lg"
          />
        </div>
      </div>

      <div className="pt-16 pb-8 px-6 text-center">
        <h1 className="text-3xl font-bold text-gray-800 tracking-tight">{guild.name}</h1>
        <p className="mt-2 text-md text-gray-600">.gg/ishaqzaade</p>

        <div className="mt-6 flex justify-center space-x-8">
          <div className="text-center">
            <p className="text-3xl font-bold text-pink-600">{onlineMembers.toLocaleString()}</p>
            <p className="text-sm text-gray-500 uppercase tracking-wider flex items-center justify-center">
              <span className="h-2 w-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              Online
            </p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-700">{totalMembers.toLocaleString()}</p>
            <p className="text-sm text-gray-500 uppercase tracking-wider">Members</p>
          </div>
        </div>

        <div className="mt-6 space-x-2">
            <span className="inline-block bg-pink-100 text-pink-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">Chilling</span>
            <span className="inline-block bg-pink-100 text-pink-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">Dating</span>
            <span className="inline-block bg-pink-100 text-pink-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">Community</span>
        </div>

        <a 
          href="https://discord.gg/KGqu8EDM6f"
          target="_blank"
          rel="noopener noreferrer"
          className="
            mt-8 w-full inline-flex items-center justify-center px-6 py-3
            border border-transparent text-lg font-bold rounded-xl
            text-white bg-pink-500 hover:bg-pink-600
            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500
            transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg hover:shadow-pink-400/50
          "
        >
          <DiscordIcon className="w-6 h-6 mr-3" />
          Join Server
        </a>

        <button
          onClick={() => setShowMoreInfo(!showMoreInfo)}
          className="mt-4 text-sm font-semibold text-pink-600 hover:text-pink-800 transition-colors duration-200 focus:outline-none inline-flex items-center gap-2"
          aria-expanded={showMoreInfo}
          aria-controls="more-info-panel"
        >
          {showMoreInfo ? 'Show Less' : 'More Info'}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-4 w-4 transform transition-transform duration-300 ${showMoreInfo ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <div
          id="more-info-panel"
          className={`
            transition-all duration-500 ease-in-out overflow-hidden text-left
            ${showMoreInfo ? 'max-h-[500px] opacity-100 pt-6' : 'max-h-0 opacity-0'}
          `}
        >
          <div className="border-t border-pink-200/50 mb-4"></div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">About Server</h3>
          <p className="text-gray-600 text-sm whitespace-pre-wrap">
            {guild.description || 'A friendly place for chilling, dating, and building a great community. Join us!'}
          </p>
        </div>

      </div>
    </div>
  );
};

export default ServerInfoCard;
