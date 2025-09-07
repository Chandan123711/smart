import React from 'react';
import { FileText, Users, Clock, CheckCircle, ArrowRight, AlertTriangle, Zap, Shield } from 'lucide-react';
import { Issue } from '../App';

interface HomeProps {
  onNavigate: (page: string) => void;
  issues: Issue[];
}

const Home: React.FC<HomeProps> = ({ onNavigate, issues }) => {
  const totalIssues = issues.length;
  const resolvedIssues = issues.filter(issue => issue.status === 'resolved').length;
  const pendingIssues = issues.filter(issue => issue.status === 'pending').length;
  const inProgressIssues = issues.filter(issue => issue.status === 'in-progress').length;

  const recentIssues = issues.slice(0, 3);

  const stats = [
    { 
      label: 'Total Reports', 
      value: totalIssues, 
      icon: FileText, 
      color: 'bg-blue-500',
      textColor: 'text-blue-600'
    },
    { 
      label: 'Resolved Issues', 
      value: resolvedIssues, 
      icon: CheckCircle, 
      color: 'bg-green-500',
      textColor: 'text-green-600'
    },
    { 
      label: 'In Progress', 
      value: inProgressIssues, 
      icon: Clock, 
      color: 'bg-orange-500',
      textColor: 'text-orange-600'
    },
    { 
      label: 'Pending Review', 
      value: pendingIssues, 
      icon: AlertTriangle, 
      color: 'bg-red-500',
      textColor: 'text-red-600'
    }
  ];

  const features = [
    {
      icon: Zap,
      title: 'Real-time Reporting',
      description: 'Report civic issues instantly with photos and location tagging'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Citizens and local government working together for better communities'
    },
    {
      icon: Shield,
      title: 'Transparent Process',
      description: 'Track your reports from submission to resolution with full transparency'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Smart Samadhan
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Empowering citizens to report civic issues and enabling local governments to respond efficiently
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow">
                  <div className="flex items-center">
                    <div className={`${stat.color} p-3 rounded-lg`}>
                      <Icon size={24} className="text-white" />
                    </div>
                    <div className="ml-4">
                      <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                      <p className={`text-2xl font-bold ${stat.textColor}`}>{stat.value}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How Smart Samadhan Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our platform streamlines the process of reporting and resolving civic issues
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon size={24} className="text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Issues Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Recent Issues</h2>
            <button
              onClick={() => onNavigate('track')}
              className="text-blue-600 hover:text-blue-700 font-semibold flex items-center"
            >
              View All Issues
              <ArrowRight size={16} className="ml-1" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentIssues.map((issue) => (
              <div key={issue.id} className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                {issue.images.length > 0 && (
                  <img 
                    src={issue.images[0]} 
                    alt={issue.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-sm font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded">
                      {issue.category}
                    </span>
                    <span className={`text-xs font-medium px-2 py-1 rounded ${
                      issue.status === 'resolved' ? 'bg-green-100 text-green-700' :
                      issue.status === 'in-progress' ? 'bg-orange-100 text-orange-700' :
                      issue.status === 'acknowledged' ? 'bg-blue-100 text-blue-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {issue.status.replace('-', ' ')}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{issue.title}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{issue.description}</p>
                  <p className="text-xs text-gray-500">{issue.location.address}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of citizens helping to improve our communities
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;