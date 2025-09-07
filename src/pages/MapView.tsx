import React, { useState } from 'react';
import { MapPin, Filter, Layers, Search, Navigation, ZoomIn, ZoomOut } from 'lucide-react';
import { Issue } from '../App';

interface MapViewProps {
  issues: Issue[];
}

const MapView: React.FC<MapViewProps> = ({ issues }) => {
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [zoomLevel, setZoomLevel] = useState(12);

  const filteredIssues = issues.filter(issue => {
    const matchesStatus = statusFilter === 'all' || issue.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || issue.category === categoryFilter;
    return matchesStatus && matchesCategory;
  });

  const getMarkerColor = (status: Issue['status']) => {
    switch (status) {
      case 'resolved': return 'bg-green-500';
      case 'in-progress': return 'bg-orange-500';
      case 'acknowledged': return 'bg-blue-500';
      case 'pending': return 'bg-red-500';
      case 'closed': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getPrioritySize = (priority: Issue['priority']) => {
    switch (priority) {
      case 'urgent': return 'w-6 h-6';
      case 'high': return 'w-5 h-5';
      case 'medium': return 'w-4 h-4';
      case 'low': return 'w-3 h-3';
      default: return 'w-4 h-4';
    }
  };

  const categories = [...new Set(issues.map(issue => issue.category))];

  // Mock map coordinates for demonstration
  const mapCenter = { lat: 28.6139, lng: 77.2090 };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Map View</h1>
          <p className="text-gray-600">Interactive map showing all reported civic issues</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-200px)]">
          {/* Filters Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-4 h-fit">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Filter size={18} className="mr-2" />
                Filters
              </h3>

              {/* Status Filter */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="acknowledged">Acknowledged</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  <option value="all">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              {/* Legend */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Legend</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                    <span>Pending</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                    <span>Acknowledged</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
                    <span>In Progress</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    <span>Resolved</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-gray-500 rounded-full mr-2"></div>
                    <span>Closed</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h5 className="font-medium text-gray-900 mb-2">Priority Sizes</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <div className="w-6 h-6 bg-gray-400 rounded-full mr-2 flex items-center justify-center">
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                      </div>
                      <span>Urgent</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-5 h-5 bg-gray-400 rounded-full mr-2 flex items-center justify-center">
                        <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                      </div>
                      <span>High</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-gray-400 rounded-full mr-2 flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                      <span>Medium</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-gray-400 rounded-full mr-2"></div>
                      <span>Low</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Issue Count */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-600">
                  <span className="font-medium">{filteredIssues.length}</span> issues displayed
                </div>
              </div>
            </div>
          </div>

          {/* Map Container */}
          <div className="lg:col-span-3">
            <div className="relative bg-white rounded-lg shadow-md h-full overflow-hidden">
              {/* Map Controls */}
              <div className="absolute top-4 right-4 z-10 flex flex-col space-y-2">
                <button
                  onClick={() => setZoomLevel(prev => Math.min(prev + 1, 18))}
                  className="bg-white shadow-md rounded-md p-2 hover:bg-gray-50"
                >
                  <ZoomIn size={18} />
                </button>
                <button
                  onClick={() => setZoomLevel(prev => Math.max(prev - 1, 8))}
                  className="bg-white shadow-md rounded-md p-2 hover:bg-gray-50"
                >
                  <ZoomOut size={18} />
                </button>
                <button className="bg-white shadow-md rounded-md p-2 hover:bg-gray-50">
                  <Navigation size={18} />
                </button>
                <button className="bg-white shadow-md rounded-md p-2 hover:bg-gray-50">
                  <Layers size={18} />
                </button>
              </div>

              {/* Mock Map Background */}
              <div className="w-full h-full bg-gradient-to-br from-green-100 via-blue-50 to-blue-100 relative">
                {/* Street Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <div className="w-full h-0.5 bg-gray-400 absolute top-1/4"></div>
                  <div className="w-full h-0.5 bg-gray-400 absolute top-1/2"></div>
                  <div className="w-full h-0.5 bg-gray-400 absolute top-3/4"></div>
                  <div className="h-full w-0.5 bg-gray-400 absolute left-1/4"></div>
                  <div className="h-full w-0.5 bg-gray-400 absolute left-1/2"></div>
                  <div className="h-full w-0.5 bg-gray-400 absolute left-3/4"></div>
                </div>

                {/* Issue Markers */}
                {filteredIssues.map((issue, index) => {
                  // Mock positioning based on index for demo
                  const left = 20 + (index % 5) * 15;
                  const top = 15 + Math.floor(index / 5) * 20;
                  
                  return (
                    <div
                      key={issue.id}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                      style={{ left: `${left}%`, top: `${top}%` }}
                      onClick={() => setSelectedIssue(issue)}
                    >
                      <div
                        className={`${getMarkerColor(issue.status)} ${getPrioritySize(issue.priority)} rounded-full border-2 border-white shadow-lg hover:scale-110 transition-transform`}
                      >
                        <MapPin className="w-full h-full text-white p-0.5" />
                      </div>
                    </div>
                  );
                })}

                {/* Map Labels */}
                <div className="absolute top-4 left-4 bg-white bg-opacity-90 rounded-md px-3 py-2 text-sm font-medium">
                  New Delhi
                </div>

                <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 rounded-md px-3 py-2 text-xs text-gray-600">
                  Zoom Level: {zoomLevel}
                </div>
              </div>

              {/* Selected Issue Popup */}
              {selectedIssue && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-xl p-4 max-w-sm w-full mx-4 z-20">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold text-gray-900">{selectedIssue.title}</h4>
                    <button
                      onClick={() => setSelectedIssue(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ×
                    </button>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <p className="text-gray-600">{selectedIssue.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        selectedIssue.status === 'resolved' ? 'bg-green-100 text-green-700' :
                        selectedIssue.status === 'in-progress' ? 'bg-orange-100 text-orange-700' :
                        selectedIssue.status === 'acknowledged' ? 'bg-blue-100 text-blue-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {selectedIssue.status.replace('-', ' ')}
                      </span>
                      
                      <span className="text-xs text-gray-500">
                        {selectedIssue.reportedAt.toLocaleDateString()}
                      </span>
                    </div>
                    
                    <div className="flex items-center text-xs text-gray-500">
                      <MapPin size={12} className="mr-1" />
                      {selectedIssue.location.address}
                    </div>
                    
                    <div className="pt-2 border-t border-gray-100">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">
                          Reported by {selectedIssue.reportedBy}
                        </span>
                        <span className={`text-xs font-medium capitalize ${
                          selectedIssue.priority === 'urgent' ? 'text-red-600' :
                          selectedIssue.priority === 'high' ? 'text-orange-600' :
                          selectedIssue.priority === 'medium' ? 'text-yellow-600' :
                          'text-green-600'
                        }`}>
                          {selectedIssue.priority} priority
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;