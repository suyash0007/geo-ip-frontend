
import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import { GeoData } from '../types';

interface SearchBarProps {
  onSearch: (ip: string) => void;
  error: string;
  geoData: GeoData | null;
  userIp: string;
  onReset: () => void;
  clickedIp: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, error, geoData, userIp, onReset, clickedIp }) => {
  const [ipInput, setIpInput] = useState('');

  useEffect(() => {
    if (clickedIp) {
      setIpInput(clickedIp);
    }
  }, [clickedIp]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(ipInput);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <form onSubmit={handleSubmit} className="relative">
        <input 
          type="text" 
          placeholder="Search for any IP address"
          className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-400 focus:border-transparent outline-none transition-all bg-white/80"
          value={ipInput}
          onChange={(e) => setIpInput(e.target.value)}
        />
        <FaSearch className="absolute left-3 top-3.5 text-slate-400" />
        <button 
          type="submit" 
          className="absolute right-2 top-2 bg-sky-600 text-white p-1.5 rounded-md hover:bg-sky-700 transition-colors cursor-pointer"
        >
          Go
        </button>
      </form>
      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      
      {/* Assignment: "Clear the search and revert geolocation to the logged-in user" */}
      {geoData && userIp !== geoData.ip && (
        <button 
          type="button"
          onClick={() => {
            setIpInput('');
            onReset();
          }}
          className="mt-4 text-sm text-sky-600 hover:text-sky-800 underline font-medium cursor-pointer"
          aria-label="Clear search and revert to my location"
        >
          Clear search — show my location
        </button>
      )}
    </div>
  );
};

export default SearchBar;
