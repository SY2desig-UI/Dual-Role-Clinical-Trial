import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { CheckCircle, Settings, Calendar, Users, Clock, MapPin, Activity, Eye } from "lucide-react";

interface Trial {
  id: string;
  title: string;
  category: string;
  status: 'active' | 'completed' | 'pending' | 'recruiting';
  progress: number;
  participants?: number;
  totalParticipants?: number;
}

interface TrialCardProps {
  trial: Trial;
  userRole: 'creator' | 'participant';
  variant?: 'creator' | 'participant';
}

export function TrialCard({ trial, userRole, variant = userRole }: TrialCardProps) {
  const getStatusConfig = (status: string, cardVariant: string) => {
    if (cardVariant === 'creator') {
      // Blue theme for My Trials (Creator)
      switch (status) {
        case 'active': 
          return { 
            badge: 'bg-blue-100 text-blue-700 border-blue-200',
            icon: <Activity className="h-3 w-3" />,
            progress: 'bg-blue-500'
          };
        case 'completed': 
          return { 
            badge: 'bg-blue-600 text-white border-blue-600',
            icon: <CheckCircle className="h-3 w-3" />,
            progress: 'bg-blue-500'
          };
        case 'pending': 
          return { 
            badge: 'bg-blue-200 text-blue-800 border-blue-300',
            icon: <Clock className="h-3 w-3" />,
            progress: 'bg-blue-400'
          };
        case 'recruiting': 
          return { 
            badge: 'bg-blue-50 text-blue-600 border-blue-200',
            icon: <Users className="h-3 w-3" />,
            progress: 'bg-blue-500'
          };
        default: 
          return { 
            badge: 'bg-blue-100 text-blue-700 border-blue-200',
            icon: <Clock className="h-3 w-3" />,
            progress: 'bg-blue-500'
          };
      }
    } else {
      // Green theme for Enrolled Trial (Participant)
      switch (status) {
        case 'active': 
          return { 
            badge: 'bg-emerald-100 text-emerald-700 border-emerald-200',
            icon: <Activity className="h-3 w-3" />,
            progress: 'bg-emerald-500'
          };
        case 'completed': 
          return { 
            badge: 'bg-emerald-600 text-white border-emerald-600',
            icon: <CheckCircle className="h-3 w-3" />,
            progress: 'bg-emerald-500'
          };
        case 'pending': 
          return { 
            badge: 'bg-emerald-200 text-emerald-800 border-emerald-300',
            icon: <Clock className="h-3 w-3" />,
            progress: 'bg-emerald-400'
          };
        case 'recruiting': 
          return { 
            badge: 'bg-emerald-50 text-emerald-600 border-emerald-200',
            icon: <Users className="h-3 w-3" />,
            progress: 'bg-emerald-500'
          };
        default: 
          return { 
            badge: 'bg-emerald-100 text-emerald-700 border-emerald-200',
            icon: <Clock className="h-3 w-3" />,
            progress: 'bg-emerald-500'
          };
      }
    }
  };

  const statusConfig = getStatusConfig(trial.status, variant);

  return (
    <Card className="w-full border border-gray-200 hover:border-gray-300 transition-colors">
      <CardHeader className="pb-4">
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <Badge className={`${statusConfig.badge} flex items-center gap-1 px-2 py-1`}>
              {statusConfig.icon}
              {trial.status.charAt(0).toUpperCase() + trial.status.slice(1)}
            </Badge>
            <Badge variant="outline" className="text-xs text-gray-600">
              {trial.category}
            </Badge>
          </div>
          
          <CardTitle className="text-lg font-semibold leading-tight text-gray-900">
            {trial.title}
          </CardTitle>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Progress Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-gray-700">Progress</span>
            <span className="font-semibold text-gray-900">{trial.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all ${statusConfig.progress}`}
              style={{ width: `${trial.progress}%` }}
            />
          </div>
        </div>

        {/* Stats section */}
        {trial.participants && trial.totalParticipants && (
          <div className={`flex items-center justify-between p-3 rounded-lg border ${
            variant === 'creator' 
              ? 'bg-blue-50 border-blue-100' 
              : 'bg-emerald-50 border-emerald-100'
          }`}>
            <div className={`flex items-center gap-2 text-sm ${
              variant === 'creator' ? 'text-blue-600' : 'text-emerald-600'
            }`}>
              <Users className="h-4 w-4" />
              <span>Participants</span>
            </div>
            <span className="font-semibold text-gray-900">
              {trial.participants}/{trial.totalParticipants}
            </span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          {userRole === 'participant' ? (
            <>
              <Button size="sm" className={`flex-1 ${variant === 'participant' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-600 hover:bg-blue-700'}`}>
                <CheckCircle className="h-4 w-4 mr-2" />
                Check-in
              </Button>
              <Button size="sm" variant="outline" className="flex-1">
                <Eye className="h-4 w-4 mr-2" />
                View
              </Button>
            </>
          ) : (
            <Button size="sm" className={`w-full ${variant === 'creator' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}>
              <Settings className="h-4 w-4 mr-2" />
              Manage Trial
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}