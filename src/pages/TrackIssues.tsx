import React, { useState } from 'react';
import { Search, Filter, MapPin, Calendar, User, ChevronRight, Clock, CheckCircle, AlertTriangle, Eye } from 'lucide-react';
import { Issue } from '../App';

interface TrackIssuesProps {
  issues: Issue[];
}

const TrackIssues: React.FC<TrackIssuesProps> = ({ issues }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);

  const filteredIssues = issues.filter(issue => {
    const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         issue.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         issue.location.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || issue.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || issue.category === categoryFilter;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusColor = (status: Issue['status']) => {
    switch (status) {
      case 'resolved': return 'bg-green-100 text-green-700 border-green-200';
      case 'in-progress': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'acknowledged': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'pending': return 'bg-red-100 text-red-700 border-red-200';
      case 'closed': return 'bg-gray-100 text-gray-700 border-gray-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: Issue['status']) => {
    switch (status) {
      case 'resolved': return <CheckCircle size={16} />;
      case 'in-progress': return <Clock size={16} />;
      case 'acknowledged': return <Eye size={16} />;
      case 'pending': return <AlertTriangle size={16} />;
      case 'closed': return <CheckCircle size={16} />;
      default: return <AlertTriangle size={16} />;
    }
  };

  const getPriorityColor = (priority: Issue['priority']) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const categories = [...new Set(issues.map(issue => issue.category))];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Track Issues</h1>
          <p className="text-gray-600">Monitor the status and progress of all reported civic issues</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search issues..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Status Filter */}
            <div className="relative">
              <Filter size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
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
            <div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Results Count */}
            <div className="flex items-center text-gray-600">
              <span className="font-medium">{filteredIssues.length}</span>
              <span className="ml-1">issues found</span>
            </div>
          </div>
        </div>

        {/* Issues Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Issues List */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {filteredIssues.map((issue) => (
                <div
                  key={issue.id}
                  className={`bg-white rounded-lg shadow-md border-l-4 ${getPriorityColor(issue.priority)} hover:shadow-lg transition-shadow cursor-pointer`}
                  onClick={() => setSelectedIssue(issue)}
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 mr-3">{issue.title}</h3>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(issue.status)}`}>
                            {getStatusIcon(issue.status)}
                            <span className="ml-1 capitalize">{issue.status.replace('-', ' ')}</span>
                          </span>
                        </div>
                        <p className="text-gray-600 mb-3 line-clamp-2">{issue.description}</p>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center">
                            <MapPin size={14} className="mr-1" />
                            <span>{issue.location.address}</span>
                          </div>
                          <div className="flex items-center">
                            <Calendar size={14} className="mr-1" />
                            <span>{issue.reportedAt.toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center">
                            <User size={14} className="mr-1" />
                            <span>{issue.reportedBy}</span>
                          </div>
                        </div>
                      </div>
                      <ChevronRight size={20} className="text-gray-400 ml-4" />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded">
                        {issue.category}
                      </span>
                      <div className="flex items-center text-sm text-gray-500">
                        <span className="mr-2">Priority:</span>
                        <span className={`font-medium capitalize ${
                          issue.priority === 'urgent' ? 'text-red-600' :
                          issue.priority === 'high' ? 'text-orange-600' :
                          issue.priority === 'medium' ? 'text-yellow-600' :
                          'text-green-600'
                        }`}>
                          {issue.priority}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {filteredIssues.length === 0 && (
                <div className="text-center py-12">
                  <AlertTriangle size={48} className="text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Issues Found</h3>
                  <p className="text-gray-500">Try adjusting your search criteria or filters</p>
                </div>
              )}
            </div>
          </div>

          {/* Issue Details Panel */}
          <div className="lg:col-span-1">
            {selectedIssue ? (
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Issue Details</h3>
                
                {/* Images */}
                {selectedIssue.images.length > 0 && (
                  <div className="mb-4">
                    <img
                      src={selectedIssue.images[0]}
                      alt={selectedIssue.title}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">{selectedIssue.title}</h4>
                    <p className="text-gray-600 text-sm">{selectedIssue.description}</p>
                  </div>

                  <div>
                    <h5 className="font-medium text-gray-900 mb-1">Status</h5>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(selectedIssue.status)}`}>
                      {getStatusIcon(selectedIssue.status)}
                      <span className="ml-2 capitalize">{selectedIssue.status.replace('-', ' ')}</span>
                    </span>
                  </div>

                  <div>
                    <h5 className="font-medium text-gray-900 mb-1">Category</h5>
                    <p className="text-gray-600 text-sm">{selectedIssue.category}</p>
                  </div>

                  <div>
                    <h5 className="font-medium text-gray-900 mb-1">Priority</h5>
                    <span className={`text-sm font-medium capitalize ${
                      selectedIssue.priority === 'urgent' ? 'text-red-600' :
                      selectedIssue.priority === 'high' ? 'text-orange-600' :
                      selectedIssue.priority === 'medium' ? 'text-yellow-600' :
                      'text-green-600'
                    }`}>
                      {selectedIssue.priority}
                    </span>
                  </div>

                  <div>
                    <h5 className="font-medium text-gray-900 mb-1">Location</h5>
                    <p className="text-gray-600 text-sm">{selectedIssue.location.address}</p>
                  </div>

                  <div>
                    <h5 className="font-medium text-gray-900 mb-1">Reported By</h5>
                    <p className="text-gray-600 text-sm">{selectedIssue.reportedBy}</p>
                  </div>

                  <div>
                    <h5 className="font-medium text-gray-900 mb-1">Reported Date</h5>
                    <p className="text-gray-600 text-sm">{selectedIssue.reportedAt.toLocaleDateString()}</p>
                  </div>

                  {selectedIssue.assignedTo && (
                    <div>
                      <h5 className="font-medium text-gray-900 mb-1">Assigned To</h5>
                      <p className="text-gray-600 text-sm">{selectedIssue.assignedTo}</p>
                    </div>
                  )}

                  {selectedIssue.estimatedResolution && (
                    <div>
                      <h5 className="font-medium text-gray-900 mb-1">Estimated Resolution</h5>
                      <p className="text-gray-600 text-sm">{selectedIssue.estimatedResolution.toLocaleDateString()}</p>
                    </div>
                  )}

                  {selectedIssue.notes && (
                    <div>
                      <h5 className="font-medium text-gray-900 mb-1">Notes</h5>
                      <p className="text-gray-600 text-sm">{selectedIssue.notes}</p>
                    </div>
                  )}

                  <div>
                    <h5 className="font-medium text-gray-900 mb-1">Community Support</h5>
                    <p className="text-gray-600 text-sm">{selectedIssue.upvotes} upvotes</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <Eye size={48} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Select an Issue</h3>
                <p className="text-gray-500">Click on any issue to view detailed information</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackIssues;