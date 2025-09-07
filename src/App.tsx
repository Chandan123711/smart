import React, { useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import ReportIssue from './pages/ReportIssue';
import TrackIssues from './pages/TrackIssues';
import MapView from './pages/MapView';
import About from './pages/About';
import Contact from './pages/Contact';
import Dashboard from './pages/Dashboard';
import Footer from './components/Footer';

export type Issue = {
  id: string;
  title: string;
  description: string;
  category: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'acknowledged' | 'in-progress' | 'resolved' | 'closed';
  images: string[];
  reportedBy: string;
  reportedAt: Date;
  assignedTo?: string;
  department?: string;
  estimatedResolution?: Date;
  actualResolution?: Date;
  notes?: string;
  upvotes: number;
};

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [issues, setIssues] = useState<Issue[]>([
    {
      id: '1',
      title: 'Large pothole on Main Street',
      description: 'Deep pothole causing vehicle damage near the intersection',
      category: 'Roads & Transportation',
      location: {
        lat: 28.6139,
        lng: 77.2090,
        address: 'Main Street, Sector 12, New Delhi'
      },
      priority: 'high',
      status: 'in-progress',
      images: ['https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg'],
      reportedBy: 'Rahul Sharma',
      reportedAt: new Date('2024-01-15'),
      assignedTo: 'Public Works Department',
      department: 'Roads & Transportation',
      estimatedResolution: new Date('2024-01-20'),
      notes: 'High traffic area, priority repair needed',
      upvotes: 23
    },
    {
      id: '2',
      title: 'Broken streetlight',
      description: 'Streetlight not working for past week, affecting safety',
      category: 'Street Lighting',
      location: {
        lat: 28.6129,
        lng: 77.2295,
        address: 'Park Avenue, Sector 8, New Delhi'
      },
      priority: 'medium',
      status: 'acknowledged',
      images: ['https://images.pexels.com/photos/4108715/pexels-photo-4108715.jpeg'],
      reportedBy: 'Priya Singh',
      reportedAt: new Date('2024-01-14'),
      assignedTo: 'Electrical Department',
      department: 'Street Lighting',
      estimatedResolution: new Date('2024-01-18'),
      upvotes: 15
    },
    {
      id: '3',
      title: 'Overflowing garbage bin',
      description: 'Waste bin overflowing, creating sanitation issues',
      category: 'Waste Management',
      location: {
        lat: 28.6149,
        lng: 77.2085,
        address: 'Gandhi Market, Sector 15, New Delhi'
      },
      priority: 'urgent',
      status: 'pending',
      images: ['https://images.pexels.com/photos/2827392/pexels-photo-2827392.jpeg'],
      reportedBy: 'Amit Kumar',
      reportedAt: new Date('2024-01-16'),
      department: 'Sanitation',
      upvotes: 31
    }
  ]);

  const addIssue = (issue: Omit<Issue, 'id' | 'reportedAt' | 'upvotes'>) => {
    const newIssue: Issue = {
      ...issue,
      id: Date.now().toString(),
      reportedAt: new Date(),
      upvotes: 0
    };
    setIssues(prev => [newIssue, ...prev]);
  };

  const updateIssueStatus = (id: string, status: Issue['status'], notes?: string) => {
    setIssues(prev => prev.map(issue => 
      issue.id === id 
        ? { 
            ...issue, 
            status, 
            notes: notes || issue.notes,
            actualResolution: status === 'resolved' ? new Date() : issue.actualResolution
          }
        : issue
    ));
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} issues={issues} />;
      case 'report':
        return <ReportIssue onSubmit={addIssue} onNavigate={setCurrentPage} />;
      case 'urgent':
        return <ReportIssue onSubmit={addIssue} onNavigate={setCurrentPage} initialPriority="urgent" />;
      case 'track':
        return <TrackIssues issues={issues} />;
      case 'map':
        return <MapView issues={issues} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'admin':
        return <Dashboard issues={issues} onUpdateStatus={updateIssueStatus} />;
      default:
        return <Home onNavigate={setCurrentPage} issues={issues} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;