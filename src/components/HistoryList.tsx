
import React from 'react';
import { FaHistory } from 'react-icons/fa';
import { GeoData } from '../types';

interface HistoryListProps {
  history: GeoData[];
  selectedHistory: string[];
  currentIp: string | undefined;
  onDeleteSelected: () => void;
  onSelect: (ip: string) => void;
  onSelectAll: (select: boolean) => void;
  onClickItem: (data: GeoData) => void;
}

const HistoryList: React.FC<HistoryListProps> = ({ 
  history, 
  selectedHistory, 
  currentIp, 
  onDeleteSelected, 
  onSelect,
  onSelectAll,
  onClickItem
}) => {
  const allSelected = history.length > 0 && selectedHistory.length === history.length;

  return (
    <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-md shadow-slate-200/50 flex-grow">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <FaHistory className="text-slate-500" /> Search History
        </h3>
        <div className="space-x-2 flex flex-wrap justify-end gap-y-1">
          {history.length > 0 && (
            <button 
              type="button"
              onClick={() => onSelectAll(!allSelected)}
              className="text-sky-600 hover:text-sky-800 text-xs font-medium cursor-pointer"
            >
              {allSelected ? 'Deselect all' : 'Select all'}
            </button>
          )}
          {selectedHistory.length > 0 && (
            <button 
              onClick={onDeleteSelected}
              className="text-red-500 hover:text-red-700 text-xs font-semibold cursor-pointer"
            >
              Delete ({selectedHistory.length})
            </button>
          )}
        </div>
      </div>

      <div className="max-h-64 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
        {history.length === 0 ? (
          <p className="text-slate-500 text-sm text-center py-4">No recent searches</p>
        ) : (
          history.map((item) => (
            <div 
              key={item.ip} 
              className={`flex items-start gap-3 p-3 rounded-lg border transition-all cursor-pointer ${
                currentIp === item.ip ? 'border-sky-200 bg-sky-50' : 'border-slate-100 hover:bg-slate-50'
              }`}
              onClick={() => onClickItem(item)}
            >
              <div className="flex items-center h-5 shrink-0 pt-px">
                <input 
                  type="checkbox"
                  className="w-4 h-4 rounded border-slate-300 text-sky-600 focus:ring-sky-400 cursor-pointer accent-sky-600"
                  checked={selectedHistory.includes(item.ip)}
                  onChange={(e) => {
                    e.stopPropagation();
                    onSelect(item.ip);
                  }}
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-slate-800 text-sm leading-tight">{item.ip}</p>
                <p className="text-xs text-slate-500 truncate leading-tight mt-0.5">{item.city}, {item.country}</p>
              </div>
              <span className="shrink-0 text-slate-400 text-sm pt-0.5" aria-hidden>
                &rarr;
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryList;
