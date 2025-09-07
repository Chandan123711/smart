import React, { useMemo, useState } from 'react';
import { FileText, Clock, CheckCircle, AlertTriangle, BarChart3, Download, Eye, Edit, MessageSquare } from 'lucide-react';
import { Issue } from '../App';

interface DashboardProps {
  issues: Issue[];
  onUpdateStatus: (id: string, status: Issue['status'], notes?: string) => void;
}

const PREDEFINED_DEPARTMENTS: { name: string; description: string; examples: string[] }[] = [
  {
    name: 'Sanitation & Solid Waste Management',
    description: 'Overflowing dustbins, garbage dumping, waste not collected',
    examples: ['Overflowing dustbins', 'Garbage dumping', 'Waste not collected']
  },
  {   
    name: 'Roads & Transport / Public Works',
    description: 'Potholes, broken footpaths, damaged speed breakers, missing signboards',
    examples: ['Potholes', 'Broken footpaths', 'Damaged speed breakers', 'Missing signboards']
  },
  {
    name: 'Street Lighting & Electrical Department',
    description: 'Malfunctioning streetlights, broken poles, dark areas',
    examples: ['Malfunctioning streetlights', 'Broken poles', 'Dark areas']
  },  
  { 
    name: 'Water Supply & Sewerage',
    description: 'Leaking pipes, blocked drains, waterlogging',
    examples: ['Leaking pipes', 'Blocked drains', 'Waterlogging']
  },
  {
    name: 'Parks & Horticulture',
    description: 'Damaged benches, unmaintained parks, broken swings',
    examples: ['Damaged benches', 'Unmaintained parks', 'Broken swings']
  },
  {
    name: 'Public Health & Safety',
    description: 'Mosquito breeding spots, stray animals, open manholes',
    examples: ['Mosquito breeding spots', 'Stray animals', 'Open manholes']
  },
  {
    name: 'Traffic & Parking',
    description: 'Traffic management and parking related complaints (optional, advanced)',
    examples: ['Illegal parking', 'No-parking enforcement', 'Traffic congestion']
  }
];

const Dashboard: React.FC<DashboardProps> = ({ issues, onUpdateStatus }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [notes, setNotes] = useState('');

  const allDepartments = useMemo(() => {
    const fromIssues = issues.map(i => i.department).filter(Boolean) as string[];
    const predefined = PREDEFINED_DEPARTMENTS.map(d => d.name);
    return Array.from(new Set([...predefined, ...fromIssues]));
  }, [issues]);

  const stats = {
    total: issues.length,
    pending: issues.filter(i => i.status === 'pending').length,
    inProgress: issues.filter(i => i.status === 'in-progress').length,
    resolved: issues.filter(i => i.status === 'resolved').length,
    avgResolutionTime: '3.2 days'
  };

  const filteredIssues = issues.filter(issue => {
    const matchesDepartment = selectedDepartment === 'all' || issue.department === selectedDepartment;
    const matchesStatus = statusFilter === 'all' || issue.status === statusFilter;
    return matchesDepartment && matchesStatus;
  });

  const departmentStats = allDepartments.map(dept => ({
    name: dept,
    total: issues.filter(i => i.department === dept).length,
    pending: issues.filter(i => i.department === dept && i.status === 'pending').length,
    resolved: issues.filter(i => i.department === dept && i.status === 'resolved').length,
    avgTime: '2.8 days'
  }));

  const getStatusColor = (status: Issue['status']) => {
    switch (status) {
      case 'resolved': return 'text-green-600 bg-green-100';
      case 'in-progress': return 'text-orange-600 bg-orange-100';
      case 'acknowledged': return 'text-blue-600 bg-blue-100';
      case 'pending': return 'text-red-600 bg-red-100';
      case 'closed': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const handleStatusUpdate = (issueId: string, newStatus: Issue['status']) => {
    onUpdateStatus(issueId, newStatus, notes);
    setSelectedIssue(null);
    setNotes('');
  };

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center">
            <FileText className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
              <p className="text-gray-600">Total Issues</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center">
            <AlertTriangle className="h-8 w-8 text-red-600" />
            <div className="ml-4">
              <p className="text-2xl font-semibold text-gray-900">{stats.pending}</p>
              <p className="text-gray-600">Pending</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center">
            <Clock className="h-8 w-8 text-orange-600" />
            <div className="ml-4">
              <p className="text-2xl font-semibold text-gray-900">{stats.inProgress}</p>
              <p className="text-gray-600">In Progress</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center">
            <CheckCircle className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-2xl font-semibold text-gray-900">{stats.resolved}</p>
              <p className="text-gray-600">Resolved</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-2xl font-semibold text-gray-900">{stats.avgResolutionTime}</p>
              <p className="text-gray-600">Avg Resolution</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Department Performance</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">Department</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Total Issues</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Pending</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Resolved</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Avg Time</th>
              </tr>
            </thead>
            <tbody>
              {departmentStats.map((dept, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4">{dept.name}</td>
                  <td className="py-3 px-4">{dept.total}</td>
                  <td className="py-3 px-4">
                    <span className="text-red-600 font-medium">{dept.pending}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-green-600 font-medium">{dept.resolved}</span>
                  </td>
                  <td className="py-3 px-4">{dept.avgTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderIssueManagement = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Departments</option>
              {allDepartments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="acknowledged">Acknowledged</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center">
              <Download size={16} className="mr-2" />
              Export
            </button>
          </div>
          <div className="flex items-end justify-end">
            <span className="text-sm text-gray-600">{filteredIssues.length} issues</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Issue</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Priority</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Department</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Reported</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredIssues.map((issue) => (
                <tr key={issue.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium text-gray-900">{issue.title}</p>
                      <p className="text-sm text-gray-600 truncate max-w-xs">{issue.description}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                      {issue.category}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-block text-xs px-2 py-1 rounded font-medium ${
                      issue.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                      issue.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                      issue.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {issue.priority}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-block text-xs px-2 py-1 rounded font-medium ${getStatusColor(issue.status)}`}>
                      {issue.status.replace('-', ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">{issue.department}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {issue.reportedAt.toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setSelectedIssue(issue)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Eye size={16} />
                      </button>
                      <button className="text-gray-600 hover:text-gray-800">
                        <Edit size={16} />
                      </button>
                      <button className="text-gray-600 hover:text-gray-800">
                        <MessageSquare size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedIssue && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-xl font-bold text-gray-900">Issue Details</h3>
                <button
                  onClick={() => setSelectedIssue(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">{selectedIssue.title}</h4>
                  <p className="text-gray-600">{selectedIssue.description}</p>
                </div>

                {selectedIssue.images.length > 0 && (
                  <div>
                    <h5 className="font-medium text-gray-900 mb-2">Images</h5>
                    <div className="grid grid-cols-2 gap-4">
                      {selectedIssue.images.map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`Issue ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-medium text-gray-900 mb-1">Location</h5>
                    <p className="text-gray-600 text-sm">{selectedIssue.location.address}</p>
                  </div>
                  <div>
                    <h5 className="font-medium text-gray-900 mb-1">Reported By</h5>
                    <p className="text-gray-600 text-sm">{selectedIssue.reportedBy}</p>
                  </div>
                  <div>
                    <h5 className="font-medium text-gray-900 mb-1">Priority</h5>
                    <span className={`inline-block text-xs px-2 py-1 rounded font-medium ${
                      selectedIssue.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                      selectedIssue.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                      selectedIssue.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {selectedIssue.priority}
                    </span>
                  </div>
                  <div>
                    <h5 className="font-medium text-gray-900 mb-1">Current Status</h5>
                    <span className={`inline-block text-xs px-2 py-1 rounded font-medium ${getStatusColor(selectedIssue.status)}`}>
                      {selectedIssue.status.replace('-', ' ')}
                    </span>
                  </div>
                </div>

                <div>
                  <h5 className="font-medium text-gray-900 mb-2">Update Status</h5>
                  <div className="flex gap-2 mb-4">
                    <button
                      onClick={() => handleStatusUpdate(selectedIssue.id, 'acknowledged')}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm hover:bg-blue-200"
                    >
                      Acknowledge
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(selectedIssue.id, 'in-progress')}
                      className="px-3 py-1 bg-orange-100 text-orange-700 rounded text-sm hover:bg-orange-200"
                    >
                      In Progress
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(selectedIssue.id, 'resolved')}
                      className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm hover:bg-green-200"
                    >
                      Resolve
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(selectedIssue.id, 'closed')}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200"
                    >
                      Close
                    </button>
                  </div>
                  
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add notes (optional)..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderDepartments = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PREDEFINED_DEPARTMENTS.map((dept) => (
          <div key={dept.name} className="bg-white rounded-lg shadow-md p-6">
            <h4 className="text-lg font-semibold text-gray-900">{dept.name}</h4>
            <p className="text-gray-600 mt-1">{dept.description}</p>
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-900 mb-2">Common issues:</p>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                {dept.examples.map(ex => (
                  <li key={ex}>{ex}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Sidebar */}
          <aside className="md:col-span-3">
            <div className="bg-white rounded-lg shadow-md p-4">
              <nav className="space-y-1">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`w-full text-left px-3 py-2 rounded-md ${activeTab === 'overview' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  Dashboard
                </button>
                <button
                  onClick={() => setActiveTab('issues')}
                  className={`w-full text-left px-3 py-2 rounded-md ${activeTab === 'issues' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  All Issues
                </button>
                <button
                  onClick={() => setActiveTab('departments')}
                  className={`w-full text-left px-3 py-2 rounded-md ${activeTab === 'departments' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  Sub-Authorities
                </button>
                <button className="w-full text-left px-3 py-2 rounded-md text-gray-700 hover:bg-gray-50">Districts</button>
                <button className="w-full text-left px-3 py-2 rounded-md text-gray-700 hover:bg-gray-50">Analytics</button>
                <button className="w-full text-left px-3 py-2 rounded-md text-gray-700 hover:bg-gray-50">Reports</button>
                <button
                  onClick={() => {
                    setActiveTab('issues');
                    setStatusFilter('in-progress');
                  }}
                  className="w-full text-left px-3 py-2 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Urgent Issues
                </button>
                <button className="w-full text-left px-3 py-2 rounded-md text-gray-700 hover:bg-gray-50">Settings</button>
              </nav>
            </div>
          </aside>

          {/* Main content */}
          <section className="md:col-span-9">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Civic Issue Resolution Dashboard</h1>
              <p className="text-gray-600">Real-time monitoring and management across districts</p>
            </div>

            <div className="bg-white rounded-lg shadow-md mb-6">
              <nav className="flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`py-4 px-2 border-b-2 font-medium text-sm ${
                    activeTab === 'overview'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('issues')}
                  className={`py-4 px-2 border-b-2 font-medium text-sm ${
                    activeTab === 'issues'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Issue Management
                </button>
                <button
                  onClick={() => setActiveTab('departments')}
                  className={`py-4 px-2 border-b-2 font-medium text-sm ${
                    activeTab === 'departments'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Departments
                </button>
              </nav>
            </div>

            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'issues' && renderIssueManagement()}
            {activeTab === 'departments' && renderDepartments()}
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;


