
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { FaSignOutAlt, FaMapMarkerAlt } from 'react-icons/fa';
import MapDisplay from '../components/MapDisplay';
import SearchBar from '../components/SearchBar';
import IPInfoCard from '../components/IPInfoCard';
import HistoryList from '../components/HistoryList';
import { GeoData } from '../types';

interface HomeProps {
  onLogout: () => void;
}

const Home: React.FC<HomeProps> = ({ onLogout }) => {
  const [geoData, setGeoData] = useState<GeoData | null>(null);
  const [history, setHistory] = useState<GeoData[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedHistory, setSelectedHistory] = useState<string[]>([]);
  const [userIp, setUserIp] = useState('');
  const [clickedIp, setClickedIp] = useState('');
  const initialFetchDone = useRef(false);

  // Initial load (run once; ref avoids double call in React Strict Mode dev)
  useEffect(() => {
    if (initialFetchDone.current) return;
    initialFetchDone.current = true;
    fetchUserIpAndData();
    const savedHistory = localStorage.getItem('searchHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('searchHistory', JSON.stringify(history));
  }, [history]);

  const apiBase = import.meta.env.VITE_API_BASE_URL || '';

  const fetchUserIpAndData = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(`${apiBase}/api/ipinfo`);
      setGeoData(response.data);
      setUserIp(response.data.ip);
    } catch (err) {
      setError('Failed to fetch initial location.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (ipInput: string) => {
    if (!ipInput) return;

    const ipRegex = /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    if (!ipRegex.test(ipInput)) {
      setError('Invalid IP address format.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.get(`${apiBase}/api/ipinfo/${ipInput}`);
      if (response.data.error) {
        setError('IP not found.');
      } else {
        setGeoData(response.data);
        addToHistory(response.data);
      }
    } catch (err) {
      setError('Failed to fetch IP data.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addToHistory = (data: GeoData) => {
    setHistory(prev => {
      const exists = prev.some(item => item.ip === data.ip);
      if (exists) return prev;
      return [data, ...prev];
    });
  };

  const handleDeleteSelected = () => {
      setHistory(prev => prev.filter(item => !selectedHistory.includes(item.ip)));
      setSelectedHistory([]);
  };

  const toggleHistorySelection = (ip: string) => {
      setSelectedHistory(prev => 
        prev.includes(ip) ? prev.filter(i => i !== ip) : [...prev, ip]
      );
  };

  const handleSelectAllHistory = (select: boolean) => {
      setSelectedHistory(select ? history.map(item => item.ip) : []);
  };

  const handleHistoryClick = (data: GeoData) => {
      setGeoData(data);
      setClickedIp(data.ip);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-slate-100 flex flex-col">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm shadow-sm shadow-slate-200/50 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-2">
                <FaMapMarkerAlt className="text-sky-600 text-2xl" />
                <h1 className="text-2xl font-bold text-slate-800">Geo IP Tracker</h1>
            </div>
            <button 
                onClick={onLogout}
                className="flex items-center space-x-2 text-slate-600 hover:text-red-500 transition-colors cursor-pointer"
            >
                <FaSignOutAlt />
                <span>Logout</span>
            </button>
        </div>
      </header>

      <main className="flex-grow flex flex-col lg:flex-row max-w-7xl mx-auto w-full p-4 lg:p-8 gap-8">
        
        {/* Sidebar / Controls */}
        <div className="w-full lg:w-1/3 space-y-6">
            <SearchBar 
              onSearch={handleSearch} 
              error={error} 
              geoData={geoData} 
              userIp={userIp}
              onReset={() => {
                setClickedIp('');
                fetchUserIpAndData();
              }}
              clickedIp={clickedIp}
            />

            <IPInfoCard geoData={geoData} />

            <HistoryList 
              history={history}
              selectedHistory={selectedHistory}
              currentIp={geoData?.ip}
              onDeleteSelected={handleDeleteSelected}
              onSelect={toggleHistorySelection}
              onSelectAll={handleSelectAllHistory}
              onClickItem={handleHistoryClick}
            />
        </div>

        {/* Map */}
        <MapDisplay geoData={geoData} loading={loading} />

      </main>
    </div>
  );
};

export default Home;
