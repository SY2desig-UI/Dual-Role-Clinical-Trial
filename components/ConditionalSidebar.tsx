import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Checkbox } from "./ui/checkbox";
import { Separator } from "./ui/separator";
import { Filter, SortAsc, Calendar, Users, Activity, BarChart3, TrendingUp } from "lucide-react";

interface ConditionalSidebarProps {
  activeTab: string;
  userRole: 'creator' | 'participant' | 'both';
}

export function ConditionalSidebar({ activeTab, userRole }: ConditionalSidebarProps) {
  if (activeTab !== 'my-trials' && activeTab !== 'enrolled-trial') {
    return null;
  }

  const isMyTrials = activeTab === 'my-trials';
  
  return (
    <aside className="hidden lg:block w-72 bg-white border-r border-gray-200 h-full overflow-y-auto">
      <div className="p-6 space-y-6">
        {/* Filters */}
        <Card className="border border-gray-200">
          <CardHeader className="pb-4">
            <CardTitle className="text-base flex items-center text-gray-900">
              <Filter className="h-4 w-4 mr-2 text-gray-600" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-3">
              <label className="text-sm font-semibold text-gray-700">Trial Status</label>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Checkbox id="active" />
                    <label htmlFor="active" className="text-sm text-gray-600">Active Trials</label>
                  </div>
                  <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">12</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Checkbox id="recruiting" />
                    <label htmlFor="recruiting" className="text-sm text-gray-600">Recruiting</label>
                  </div>
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700">5</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Checkbox id="completed" />
                    <label htmlFor="completed" className="text-sm text-gray-600">Completed</label>
                  </div>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700">8</Badge>
                </div>
              </div>
            </div>
            
            <Separator />
            
            <div className="space-y-3">
              <label className="text-sm font-semibold text-gray-700">Medical Category</label>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Checkbox id="cardiology" />
                  <label htmlFor="cardiology" className="text-sm text-gray-600">Cardiology</label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox id="immunology" />
                  <label htmlFor="immunology" className="text-sm text-gray-600">Immunology</label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox id="endocrinology" />
                  <label htmlFor="endocrinology" className="text-sm text-gray-600">Endocrinology</label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox id="neurology" />
                  <label htmlFor="neurology" className="text-sm text-gray-600">Neurology</label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sort Options */}
        <Card className="border border-gray-200">
          <CardHeader className="pb-4">
            <CardTitle className="text-base flex items-center text-gray-900">
              <SortAsc className="h-4 w-4 mr-2 text-gray-600" />
              Sort By
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="ghost" size="sm" className="w-full justify-start">
              <Calendar className="h-4 w-4 mr-3 text-gray-500" />
              <span className="text-gray-700">Date Created</span>
            </Button>
            <Button variant="ghost" size="sm" className="w-full justify-start">
              <Activity className="h-4 w-4 mr-3 text-gray-500" />
              <span className="text-gray-700">Progress Status</span>
            </Button>
            <Button variant="ghost" size="sm" className="w-full justify-start">
              <TrendingUp className="h-4 w-4 mr-3 text-gray-500" />
              <span className="text-gray-700">Performance</span>
            </Button>
            {isMyTrials && (
              <Button variant="ghost" size="sm" className="w-full justify-start">
                <Users className="h-4 w-4 mr-3 text-gray-500" />
                <span className="text-gray-700">Participant Count</span>
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card className="border border-gray-200">
          <CardHeader className="pb-4">
            <CardTitle className="text-base flex items-center text-gray-900">
              <BarChart3 className="h-4 w-4 mr-2 text-gray-600" />
              Quick Stats
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">Total Trials</span>
              <span className="text-lg font-bold text-gray-900">25</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">Active Now</span>
              <Badge className="bg-emerald-100 text-emerald-700">12</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">Avg. Progress</span>
              <span className="text-lg font-bold text-gray-900">67%</span>
            </div>
            {isMyTrials && (
              <>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">Total Participants</span>
                  <span className="text-lg font-bold text-gray-900">1,234</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">Recruitment Rate</span>
                  <Badge className="bg-blue-100 text-blue-700">87%</Badge>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="border border-gray-200">
          <CardHeader className="pb-4">
            <CardTitle className="text-base text-gray-900">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {isMyTrials ? (
              <>
                <Button className="w-full">
                  Create New Trial
                </Button>
                <Button variant="outline" className="w-full">
                  Export Data
                </Button>
              </>
            ) : (
              <>
                <Button className="w-full">
                  Find New Trials
                </Button>
                <Button variant="outline" className="w-full">
                  View My Progress
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </aside>
  );
}