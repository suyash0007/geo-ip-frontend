
import React from 'react';
import { GeoData } from '../types';

interface IPInfoCardProps {
  geoData: GeoData | null;
}

const IPInfoCard: React.FC<IPInfoCardProps> = ({ geoData }) => {
  if (!geoData) return null;

  return (
    <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-md shadow-slate-200/50 border-l-4 border-sky-500">
      <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">IP Information</h3>
      <div className="space-y-3">
        <div className="flex justify-between border-b border-slate-100 pb-2">
          <span className="text-slate-500">IP Address</span>
          <span className="font-medium text-slate-900">{geoData.ip}</span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-2">
          <span className="text-slate-500">Location</span>
          <span className="font-medium text-slate-900">{geoData.city}, {geoData.region}</span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-2">
          <span className="text-slate-500">Timezone</span>
          <span className="font-medium text-slate-900">{geoData.timezone}</span>
        </div>
        <div className="flex justify-between pt-1">
          <span className="text-slate-500">ISP</span>
          <span className="font-medium text-slate-900 text-right">{geoData.org}</span>
        </div>
      </div>
    </div>
  );
};

export default IPInfoCard;
