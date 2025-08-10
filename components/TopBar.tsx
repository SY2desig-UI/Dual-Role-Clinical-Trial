import { Search, Mic, Bell, Wallet, Sparkles, Zap } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Separator } from "./ui/separator";
import { MobileNav } from "./MobileNav";

interface TopBarProps {
  userRole: 'creator' | 'participant' | 'both';
  userName: string;
  walletAddress: string;
  rewardTokens: number;
  notificationCount: number;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function TopBar({ userRole, userName, walletAddress, rewardTokens, notificationCount, activeTab, onTabChange }: TopBarProps) {
  const displayWallet = `${walletAddress.slice(0, 5)}...`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        {/* Mobile Navigation */}
        <div className="md:hidden mr-4">
          <MobileNav activeItem={activeTab} onItemClick={onTabChange} />
        </div>

        {/* Brand */}
        <div className="mr-8 flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900">
            <Zap className="h-4 w-4 text-white" />
          </div>
          <span className="hidden font-bold sm:inline-block">ClinicalTrials</span>
        </div>

        {/* Navigation Links */}
        <nav className="mr-8 hidden md:flex items-center space-x-6">
          <button
            onClick={() => onTabChange('explore')}
            className={`text-sm font-medium transition-colors hover:text-gray-900 ${
              activeTab === 'explore'
                ? 'text-gray-900'
                : 'text-gray-500'
            }`}
          >
            Explore
          </button>
          <button
            onClick={() => onTabChange('dashboard')}
            className={`text-sm font-medium transition-colors hover:text-gray-900 ${
              activeTab === 'dashboard'
                ? 'text-gray-900'
                : 'text-gray-500'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => onTabChange('my-trials')}
            className={`text-sm font-medium transition-colors hover:text-gray-900 ${
              activeTab === 'my-trials'
                ? 'text-gray-900'
                : 'text-gray-500'
            }`}
          >
            My Trials
          </button>
          <button
            onClick={() => onTabChange('enrolled-trial')}
            className={`text-sm font-medium transition-colors hover:text-gray-900 ${
              activeTab === 'enrolled-trial'
                ? 'text-gray-900'
                : 'text-gray-500'
            }`}
          >
            Enrolled Trial
          </button>
          <button
            onClick={() => onTabChange('trials-token')}
            className={`text-sm font-medium transition-colors hover:text-gray-900 ${
              activeTab === 'trials-token'
                ? 'text-gray-900'
                : 'text-gray-500'
            }`}
          >
            TrialsToken
          </button>
        </nav>

        {/* Search Bar */}
        <div className="flex flex-1 items-center justify-center space-x-2 mr-4">
          <div className="w-full max-w-lg relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              type="search"
              placeholder="Search trials, conditions, treatments..."
              className="w-full rounded-full pl-10 pr-4 bg-gray-50 border border-gray-200"
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-2">
          {/* Voice AI */}
          <Button variant="outline" size="sm">
            <div className="relative">
              <Mic className="h-4 w-4 text-gray-600" />
              <Sparkles className="absolute -top-1 -right-1 h-2 w-2 text-gray-400" />
            </div>
            <span className="hidden text-gray-700 sm:inline ml-2">Ask AI</span>
          </Button>

          <Separator orientation="vertical" className="h-6" />

          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-4 w-4" />
            {notificationCount > 0 && (
              <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center">
                {notificationCount}
              </Badge>
            )}
          </Button>

          {/* Wallet */}
          <Button variant="outline" size="sm" className="gap-2">
            <Wallet className="h-4 w-4" />
            <span className="hidden md:inline text-sm">{displayWallet}</span>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              {rewardTokens} RCT
            </Badge>
          </Button>

          {/* Profile */}
          <Button variant="ghost" size="sm" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-8 w-8">
              <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userName}`} />
              <AvatarFallback className="bg-gray-900 text-white">
                {userName.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </Button>
        </div>
      </div>
    </header>
  );
}