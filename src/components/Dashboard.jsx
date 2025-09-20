import React from 'react';
import { TrendingUp, Users, DollarSign, Music, Play, Pause } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Card from './ui/Card';
import Button from './ui/Button';

const Dashboard = () => {
  const { state, dispatch } = useApp();

  const stats = [
    {
      title: 'Revenue Today',
      value: '$1,247.20',
      change: '+12.5%',
      icon: DollarSign,
      color: 'text-accent'
    },
    {
      title: 'Active Users',
      value: '8,420',
      change: '+5.2%',
      icon: Users,
      color: 'text-primary'
    },
    {
      title: 'Streams',
      value: '45.2K',
      change: '+18.1%',
      icon: Music,
      color: 'text-accent'
    },
    {
      title: 'Engagement Score',
      value: `${state.user.engagementScore}%`,
      change: '+3.4%',
      icon: TrendingUp,
      color: 'text-primary'
    }
  ];

  const recentTracks = [
    {
      id: 1,
      title: 'Neon Dreams',
      artist: 'SynthWave Collective',
      streams: '12.4K',
      revenue: '$89.20',
      cover: '/api/placeholder/60/60'
    },
    {
      id: 2,
      title: 'Digital Horizon',
      artist: 'CyberSound',
      streams: '8.7K',
      revenue: '$62.10',
      cover: '/api/placeholder/60/60'
    },
    {
      id: 3,
      title: 'Electric Pulse',
      artist: 'Bass Frequency',
      streams: '15.2K',
      revenue: '$108.40',
      cover: '/api/placeholder/60/60'
    }
  ];

  const pricingInsights = [
    {
      tier: 'Premium',
      currentPrice: '$9.99',
      suggestedPrice: '$11.99',
      reason: 'High engagement detected'
    },
    {
      tier: 'Creator Pro',
      currentPrice: '$19.99',
      suggestedPrice: '$17.99',
      reason: 'Competitive pressure'
    }
  ];

  return (
    <div className="space-y-xl animate-fade-in">
      {/* Welcome Section */}
      <div className="text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-sm">
          Welcome back, {state.user.fName}!
        </h1>
        <p className="text-text-secondary text-base sm:text-lg">
          Here's what's happening with your music platform today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-lg">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-secondary text-sm mb-xs">{stat.title}</p>
                  <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                  <p className={`text-sm ${stat.color} font-medium`}>{stat.change}</p>
                </div>
                <div className={`p-sm rounded-lg bg-surface ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
        {/* Recent Tracks */}
        <Card className="p-xl">
          <h3 className="text-xl font-semibold text-text-primary mb-lg">Top Performing Tracks</h3>
          <div className="space-y-lg">
            {recentTracks.map((track) => (
              <div key={track.id} className="flex items-center space-x-lg p-sm hover:bg-surface rounded-lg transition-colors">
                <img 
                  src={track.cover} 
                  alt={track.title}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-text-primary truncate">{track.title}</p>
                  <p className="text-sm text-text-secondary truncate">{track.artist}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-text-primary">{track.revenue}</p>
                  <p className="text-sm text-text-secondary">{track.streams} streams</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Dynamic Pricing Insights */}
        <Card className="p-xl">
          <h3 className="text-xl font-semibold text-text-primary mb-lg">Pricing Insights</h3>
          <div className="space-y-lg">
            {pricingInsights.map((insight, index) => (
              <div key={index} className="p-lg bg-surface rounded-lg">
                <div className="flex items-center justify-between mb-sm">
                  <h4 className="font-medium text-text-primary">{insight.tier}</h4>
                  <span className="text-sm text-accent">AI Suggestion</span>
                </div>
                <div className="flex items-center justify-between mb-sm">
                  <span className="text-text-secondary">Current: {insight.currentPrice}</span>
                  <span className="text-primary font-medium">Suggested: {insight.suggestedPrice}</span>
                </div>
                <p className="text-sm text-text-secondary">{insight.reason}</p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full mt-sm"
                  onClick={() => {
                    dispatch({
                      type: 'UPDATE_PRICING',
                      payload: {
                        tierId: insight.tier.toLowerCase().replace(' ', ''),
                        updates: { price: parseFloat(insight.suggestedPrice.replace('$', '')) }
                      }
                    });
                  }}
                >
                  Apply Suggestion
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="p-xl">
        <h3 className="text-xl font-semibold text-text-primary mb-lg">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
          <Button variant="primary" className="w-full">
            Upload Track
          </Button>
          <Button variant="outline" className="w-full">
            Create Campaign
          </Button>
          <Button variant="outline" className="w-full">
            View Analytics
          </Button>
          <Button variant="outline" className="w-full">
            Manage Pricing
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;