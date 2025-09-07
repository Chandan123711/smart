import React from 'react';
import { Target, Users, Zap, Shield, Award, Globe, CheckCircle, ArrowRight } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: Zap,
      title: 'Real-time Reporting',
      description: 'Citizens can report civic issues instantly with photos, location tagging, and detailed descriptions'
    },
    {
      icon: Users,
      title: 'Community Engagement',
      description: 'Foster community participation and collaboration between citizens and local government'
    },
    {
      icon: Shield,
      title: 'Transparent Process',
      description: 'Complete transparency from issue reporting to resolution with real-time status updates'
    },
    {
      icon: Target,
      title: 'Efficient Resolution',
      description: 'Automated routing and prioritization ensure issues reach the right department quickly'
    },
    {
      icon: Award,
      title: 'Performance Analytics',
      description: 'Comprehensive analytics help governments track performance and improve services'
    },
    {
      icon: Globe,
      title: 'Scalable Solution',
      description: 'Built to handle multiple cities and scale with growing civic engagement needs'
    }
  ];

  const stats = [
    { label: 'Cities Using Platform', value: '150+' },
    { label: 'Issues Resolved', value: '50K+' },
    { label: 'Active Citizens', value: '25K+' },
    { label: 'Average Resolution Time', value: '3.2 days' }
  ];

  const benefits = [
    'Faster issue identification and resolution',
    'Improved citizen satisfaction and engagement',
    'Data-driven decision making for local governments',
    'Reduced administrative overhead',
    'Enhanced transparency and accountability',
    'Better resource allocation and planning'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About Smart Samadhan
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8">
            Bridging the gap between citizens and local government through technology
          </p>
          <p className="text-lg text-blue-200 max-w-3xl mx-auto">
            Smart Samadhan is a comprehensive civic issue reporting platform designed to empower citizens 
            and enable local governments to respond efficiently to community needs.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6">
                To create stronger, more responsive communities by providing a seamless platform for 
                civic engagement. We believe that every citizen should have a voice in improving 
                their neighborhood, and every local government should have the tools to listen and respond effectively.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Through Smart Samadhan, we're transforming how civic issues are reported, tracked, 
                and resolved, making local government more accessible, transparent, and accountable to the people they serve.
              </p>
              <div className="flex items-center text-blue-600 font-semibold">
                <Target size={20} className="mr-2" />
                Building Better Communities Together
              </div>
            </div>
            <div className="bg-blue-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Platform Impact</h3>
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Platform Features
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive tools designed to streamline civic issue management and resolution
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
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

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Benefits for Communities</h2>
              <p className="text-lg text-gray-600 mb-8">
                Smart Samadhan delivers tangible benefits for both citizens and local governments, 
                creating a more efficient and responsive civic ecosystem.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle size={20} className="text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">How It Works</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Report Issues</h4>
                    <p className="text-gray-600 text-sm">Citizens report problems with photos and location data</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Automatic Routing</h4>
                    <p className="text-gray-600 text-sm">Issues are automatically assigned to relevant departments</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Track Progress</h4>
                    <p className="text-gray-600 text-sm">Real-time updates keep everyone informed of resolution progress</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0">
                    4
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Issue Resolved</h4>
                    <p className="text-gray-600 text-sm">Problems are fixed and communities are improved</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-16 px-4 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Built with Modern Technology</h2>
          <p className="text-xl text-gray-300 mb-8">
            Our platform leverages cutting-edge technology to ensure scalability, security, and reliability
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400 mb-2">99.9%</div>
              <div className="text-gray-400">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400 mb-2">&lt;2s</div>
              <div className="text-gray-400">Response Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400 mb-2">24/7</div>
              <div className="text-gray-400">Monitoring</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400 mb-2">SOC 2</div>
              <div className="text-gray-400">Compliant</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Community?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join the growing network of cities using Smart Samadhan to improve civic engagement
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center">
              Start Reporting Issues
              <ArrowRight size={20} className="ml-2" />
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              For Government Partners
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;