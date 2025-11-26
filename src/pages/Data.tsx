import React from 'react';
import { Database, Upload, Download, RefreshCw } from 'lucide-react';
import Header from '../components/Header';

const Data = () => {
  const dataSources = [
    { name: 'User Database', status: 'Connected', records: '12,543', lastSync: '2 minutes ago' },
    { name: 'Analytics Events', status: 'Connected', records: '45,231', lastSync: '5 minutes ago' },
    { name: 'Sales Data', status: 'Syncing', records: '8,432', lastSync: 'In progress' },
    { name: 'Marketing Campaigns', status: 'Disconnected', records: '0', lastSync: 'Never' },
  ];

  return (
    <div className="flex-1 flex flex-col">
      <Header 
        title="Data Management" 
        subtitle="Manage your data sources and connections"
        showStartButton={false}
      />
      
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-6xl mx-auto">
          {/* Action Buttons */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-light text-white">Data Sources</h2>
            <div className="flex space-x-4">
              <button className="flex items-center px-4 py-2 bg-gray-700/50 text-gray-300 text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors duration-200">
                <Upload className="w-4 h-4 mr-2" />
                Import Data
              </button>
              <button className="flex items-center px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors duration-200">
                <Database className="w-4 h-4 mr-2" />
                Add Source
              </button>
            </div>
          </div>

          {/* Data Sources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {dataSources.map((source, index) => (
              <div key={index} className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/20">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-white">{source.name}</h3>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    source.status === 'Connected' ? 'bg-green-500/20 text-green-400' :
                    source.status === 'Syncing' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {source.status}
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Records:</span>
                    <span className="text-white">{source.records}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Last Sync:</span>
                    <span className="text-white">{source.lastSync}</span>
                  </div>
                </div>

                <div className="flex space-x-2 mt-4">
                  <button className="flex-1 flex items-center justify-center px-3 py-2 bg-gray-700/50 text-gray-300 text-sm rounded-lg hover:bg-gray-700 transition-colors duration-200">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Sync
                  </button>
                  <button className="flex-1 flex items-center justify-center px-3 py-2 bg-gray-700/50 text-gray-300 text-sm rounded-lg hover:bg-gray-700 transition-colors duration-200">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Data Preview */}
          <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700/30 p-8">
            <h3 className="text-xl font-light text-white mb-6">Recent Data Activity</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700/30">
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Source</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Action</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Records</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { source: 'User Database', action: 'Sync Complete', records: '1,234', time: '2 min ago' },
                    { source: 'Analytics Events', action: 'Data Import', records: '5,678', time: '5 min ago' },
                    { source: 'Sales Data', action: 'Sync Started', records: '890', time: '8 min ago' },
                    { source: 'User Database', action: 'Export Complete', records: '2,345', time: '15 min ago' },
                  ].map((activity, index) => (
                    <tr key={index} className="border-b border-gray-700/10">
                      <td className="py-3 px-4 text-white">{activity.source}</td>
                      <td className="py-3 px-4 text-gray-300">{activity.action}</td>
                      <td className="py-3 px-4 text-gray-300">{activity.records}</td>
                      <td className="py-3 px-4 text-gray-400">{activity.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Data;