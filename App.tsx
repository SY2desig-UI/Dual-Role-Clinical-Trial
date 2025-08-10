import React, { useState } from 'react';
import { TopBar } from './components/TopBar';
import { DashboardContent } from './components/DashboardContent';
import { ConditionalSidebar } from './components/ConditionalSidebar';
import { TrialCard } from './components/TrialCard';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Search, Filter, Globe, Users, TrendingUp, Calendar } from 'lucide-react';

// Sample data
const sampleTrials = [
  {
    id: '1',
    title: 'COVID-19 Vaccine Efficacy Study',
    category: 'Immunology',
    status: 'active' as const,
    progress: 78,
    participants: 245,
    totalParticipants: 300
  },
  {
    id: '2',
    title: 'Diabetes Management App Trial',
    category: 'Endocrinology',
    status: 'recruiting' as const,
    progress: 34,
    participants: 67,
    totalParticipants: 200
  },
  {
    id: '3',
    title: 'Mental Health Intervention Study',
    category: 'Psychology',
    status: 'completed' as const,
    progress: 100,
    participants: 150,
    totalParticipants: 150
  },
  {
    id: '4',
    title: 'Hypertension Monitoring Trial',
    category: 'Cardiology',
    status: 'pending' as const,
    progress: 12,
    participants: 23,
    totalParticipants: 180
  }
];

const sampleTodayTask = {
  title: 'Daily health check-in due',
  dueTime: '6:00 PM',
  type: 'checkin' as const
};

const sampleRewards = {
  tokensEarned: 2450,
  complianceRate: 94,
  streak: 12,
  rank: 3
};

const sampleConsent = {
  status: 'Consent active',
  lastAccess: 'Today at 2:30 PM'
};

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [userRole] = useState<'creator' | 'participant' | 'both'>('both');

  const userData = {
    name: 'Dr. Sarah Johnson',
    title: 'Clinical Researcher',
    walletAddress: '0x1234567890abcdef1234567890abcdef12345678',
    rewardTokens: 2450,
    notificationCount: 3
  };

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Top Bar with Tabs */}
      <TopBar
        userRole={userRole}
        userName={userData.name}
        walletAddress={userData.walletAddress}
        rewardTokens={userData.rewardTokens}
        notificationCount={userData.notificationCount}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Conditional Sidebar */}
        <ConditionalSidebar activeTab={activeTab} userRole={userRole} />

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Explore Content */}
          {activeTab === 'explore' && (
            <div className="flex-1 p-6 bg-white overflow-y-auto">
              {/* Hero Section */}
              <div className="mb-8">
                <div className="max-w-4xl">
                  <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
                    Discover Clinical Trials
                  </h1>
                  <p className="text-lg text-gray-600 mb-6">
                    Explore cutting-edge research opportunities and contribute to medical breakthroughs
                  </p>
                  
                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <Card className="border border-gray-200">
                      <CardContent className="p-4 text-center">
                        <Globe className="h-6 w-6 mx-auto mb-2 text-gray-600" />
                        <div className="text-xl font-bold text-gray-900">2,847</div>
                        <div className="text-xs text-gray-600">Global Trials</div>
                      </CardContent>
                    </Card>
                    <Card className="border border-gray-200">
                      <CardContent className="p-4 text-center">
                        <Users className="h-6 w-6 mx-auto mb-2 text-gray-600" />
                        <div className="text-xl font-bold text-gray-900">125K+</div>
                        <div className="text-xs text-gray-600">Participants</div>
                      </CardContent>
                    </Card>
                    <Card className="border border-gray-200">
                      <CardContent className="p-4 text-center">
                        <TrendingUp className="h-6 w-6 mx-auto mb-2 text-gray-600" />
                        <div className="text-xl font-bold text-gray-900">94%</div>
                        <div className="text-xs text-gray-600">Success Rate</div>
                      </CardContent>
                    </Card>
                    <Card className="border border-gray-200">
                      <CardContent className="p-4 text-center">
                        <Calendar className="h-6 w-6 mx-auto mb-2 text-gray-600" />
                        <div className="text-xl font-bold text-gray-900">156</div>
                        <div className="text-xs text-gray-600">Recruiting</div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Filters */}
                  <div className="flex flex-wrap gap-3 mb-6">
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      All Categories
                    </Button>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200 cursor-pointer">
                      Cardiology
                    </Badge>
                    <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-200 cursor-pointer">
                      Immunology
                    </Badge>
                    <Badge variant="secondary" className="bg-purple-100 text-purple-700 hover:bg-purple-200 cursor-pointer">
                      Neurology
                    </Badge>
                    <Badge variant="secondary" className="bg-orange-100 text-orange-700 hover:bg-orange-200 cursor-pointer">
                      Endocrinology
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Trial Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sampleTrials.map((trial) => (
                  <TrialCard
                    key={trial.id}
                    trial={trial}
                    userRole="participant"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Dashboard Content */}
          {activeTab === 'dashboard' && (
            <DashboardContent
              userRole={userRole}
              userName={userData.name}
              userTitle={userData.title}
              trials={sampleTrials}
              todayTask={sampleTodayTask}
              rewards={sampleRewards}
              consent={sampleConsent}
            />
          )}

          {/* My Trials Content */}
          {activeTab === 'my-trials' && (
            <div className="flex-1 p-6 bg-white overflow-y-auto">
              <div className="mb-8 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
                <div>
                  <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">My Created Trials</h1>
                  <p className="text-lg text-gray-600 mt-2">Manage and monitor your clinical research projects</p>
                </div>
                <div className="flex gap-3">
                  <Button className="lg:hidden" variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                  </Button>
                  <Button>
                    Create New Trial
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sampleTrials.map((trial) => (
                  <TrialCard
                    key={trial.id}
                    trial={trial}
                    userRole="creator"
                    variant="creator"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Enrolled Trial Content */}
          {activeTab === 'enrolled-trial' && (
            <div className="flex-1 p-6 bg-white overflow-y-auto">
              <div className="mb-8 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
                <div>
                  <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">My Enrolled Trials</h1>
                  <p className="text-lg text-gray-600 mt-2">Track your participation progress and health data</p>
                </div>
                <div className="flex gap-3">
                  <Button className="lg:hidden" variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                  </Button>
                  <Button>
                    Find New Trials
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sampleTrials.slice(0, 3).map((trial) => (
                  <TrialCard
                    key={trial.id}
                    trial={trial}
                    userRole="participant"
                    variant="participant"
                  />
                ))}
              </div>
            </div>
          )}

          {/* TrialsToken Content */}
          {activeTab === 'trials-token' && (
            <div className="flex-1 p-6 bg-white overflow-y-auto">
              <div className="mb-8 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
                <div>
                  <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">TrialsToken</h1>
                  <p className="text-lg text-gray-600 mt-2">Manage your trial tokens, rewards, and transactions</p>
                </div>
                <div className="flex gap-3">
                  <Button>
                    Exchange Tokens
                  </Button>
                </div>
              </div>

              {/* Token Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="border border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-lg">Token Balance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-gray-900">{sampleRewards.tokensEarned} RCT</div>
                    <div className="text-sm text-gray-500">Research Contribution Tokens</div>
                  </CardContent>
                </Card>

                <Card className="border border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-lg">This Month</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-gray-900">+324 RCT</div>
                    <div className="text-sm text-gray-500">Earned from participation</div>
                  </CardContent>
                </Card>

                <Card className="border border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-lg">Exchange Rate</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-gray-900">$0.45</div>
                    <div className="text-sm text-gray-500">Per RCT token</div>
                  </CardContent>
                </Card>
              </div>

              {/* Token Activity */}
              <Card className="border border-gray-200">
                <CardHeader>
                  <CardTitle className="text-xl">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium">Trial Check-in Completed</div>
                        <div className="text-sm text-gray-500">COVID-19 Vaccine Study</div>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">+25 RCT</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium">Weekly Survey Submitted</div>
                        <div className="text-sm text-gray-500">Diabetes Management Trial</div>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">+15 RCT</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium">Milestone Achieved</div>
                        <div className="text-sm text-gray-500">30-day participation streak</div>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">+50 RCT</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;