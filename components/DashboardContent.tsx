import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { TrialCard } from "./TrialCard";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import { Clock, TrendingUp, Shield, ChevronRight, Zap, Award, Star, Calendar, Users, BarChart3 } from "lucide-react";
import { Separator } from "./ui/separator";

interface DashboardContentProps {
  userRole: 'creator' | 'participant' | 'both';
  userName: string;
  userTitle: string;
  trials: any[];
  todayTask: {
    title: string;
    dueTime: string;
    type: 'checkin' | 'approval' | 'review';
  };
  rewards: {
    tokensEarned: number;
    complianceRate: number;
    streak: number;
    rank: number;
  };
  consent: {
    status: string;
    lastAccess: string;
  };
}

export function DashboardContent({ 
  userRole, 
  userName, 
  userTitle, 
  trials, 
  todayTask, 
  rewards, 
  consent 
}: DashboardContentProps) {
  
  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'checkin': return <Clock className="h-5 w-5" />;
      case 'approval': return <Shield className="h-5 w-5" />;
      case 'review': return <TrendingUp className="h-5 w-5" />;
      default: return <Clock className="h-5 w-5" />;
    }
  };



  return (
    <div className="flex-1 p-6 space-y-8 bg-white overflow-y-auto">
      {/* Welcome Section */}
      <div className="pb-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-900">
              Welcome back, {userName}
            </h1>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="text-gray-600">
                {userTitle}
              </Badge>
              <Badge variant="outline" className="text-gray-600">
                <Star className="h-3 w-3 mr-1" />
                Rank #{rewards.rank}
              </Badge>
            </div>
          </div>
          <div className="mt-4 lg:mt-0 lg:text-right">
            <div className="text-sm text-gray-500">Today's Progress</div>
            <div className="text-2xl font-bold text-gray-900">{rewards.complianceRate}%</div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                <Award className="h-5 w-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">RCT Tokens</p>
                <p className="text-xl font-bold text-gray-900">{rewards.tokensEarned}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                <TrendingUp className="h-5 w-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Streak</p>
                <p className="text-xl font-bold text-gray-900">{rewards.streak} days</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                <Users className="h-5 w-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Active Trials</p>
                <p className="text-xl font-bold text-gray-900">{trials.filter(t => t.status === 'active').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                <BarChart3 className="h-5 w-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Compliance</p>
                <p className="text-xl font-bold text-gray-900">{rewards.complianceRate}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Featured Trials Section */}
      <Card className="border border-gray-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-xl font-semibold">Featured Clinical Trials</CardTitle>
          <p className="text-sm text-gray-500">Discover trials that match your expertise</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* My Trials Column */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-gray-900">My Trials</h3>
                <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
                  View All <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
              <div className="space-y-4">
                {trials.slice(0, 3).map((trial) => (
                  <TrialCard 
                    key={trial.id}
                    trial={trial} 
                    userRole="creator"
                    variant="creator"
                  />
                ))}
              </div>
            </div>

            {/* Enrolled Trial Column */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-gray-900">Enrolled Trial</h3>
                <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
                  View All <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
              <div className="space-y-4">
                {trials.slice(0, 3).map((trial) => (
                  <TrialCard 
                    key={trial.id}
                    trial={trial} 
                    userRole="participant"
                    variant="participant"
                  />
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Today's Priority Task */}
      <Card className="border border-gray-200">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center text-gray-900">
            {getTaskIcon(todayTask.type)}
            <span className="ml-2">Priority Task</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h4 className="font-medium text-gray-900">{todayTask.title}</h4>
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="h-4 w-4 mr-1" />
              Due: {todayTask.dueTime}
            </div>
          </div>
          
          <Separator />
          
          <div className="space-y-3">
            <Button className="w-full">
              <Zap className="h-4 w-4 mr-2" />
              Complete Now
            </Button>
            <Button variant="outline" size="sm" className="w-full">
              View Details
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Privacy & Consent */}
      <Card className="border border-gray-200">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="h-5 w-5 mr-2 text-gray-600" />
            Data Privacy & Consent Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-gray-100 rounded-lg">
                <Shield className="h-5 w-5 text-gray-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">{consent.status}</p>
                <p className="text-sm text-gray-500">Last accessed: {consent.lastAccess}</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                View Privacy Policy
              </Button>
              <Button variant="outline">
                Manage Consent
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}