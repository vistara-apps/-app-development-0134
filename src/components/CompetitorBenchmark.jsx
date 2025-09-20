import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Eye, Users, DollarSign, Star } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';

const CompetitorBenchmark = () => {
  const [selectedMetric, setSelectedMetric] = useState('pricing');

  const competitors = [
    {
      name: 'Spotify',
      logo: '/api/placeholder/40/40',
      pricing: {
        free: 0,
        premium: 9.99,
        family: 15.99
      },
      userBase: '456M',
      engagement: {
        dailyActive: '185M',
        avgSession: '25 min',
        retention: '87%'
      },
      features: [
        'AI-powered recommendations',
        'Offline downloads',
        'Podcast platform',
        'Social sharing',
        'Cross-platform sync'
      ],
      marketShare: 31.1,
      revenue: '$13.2B',
      growth: '+12%'
    },
    {
      name: 'Apple Music',
      logo: '/api/placeholder/40/40',
      pricing: {
        free: 0,
        individual: 10.99,
        family: 16.99
      },
      userBase: '88M',
      engagement: {
        dailyActive: '72M',
        avgSession: '32 min',
        retention: '82%'
      },
      features: [
        'Lossless audio',
        'Spatial Audio',
        'Live radio',
        'Music videos',
        'Artist exclusives'
      ],
      marketShare: 15.8,
      revenue: '$4.1B',
      growth: '+8%'
    },
    {
      name: 'YouTube Music',
      logo: '/api/placeholder/40/40',
      pricing: {
        free: 0,
        premium: 9.99,
        family: 14.99
      },
      userBase: '80M',
      engagement: {
        dailyActive: '65M',
        avgSession: '28 min',
        retention: '79%'
      },
      features: [
        'Music videos',
        'YouTube integration',
        'Smart downloads',
        'Background play',
        'Ad-free experience'
      ],
      marketShare: 8.9,
      revenue: '$2.8B',
      growth: '+22%'
    },
    {
      name: 'Amazon Music',
      logo: '/api/placeholder/40/40',
      pricing: {
        free: 0,
        unlimited: 8.99,
        hd: 12.99
      },
      userBase: '55M',
      engagement: {
        dailyActive: '42M',
        avgSession: '22 min',
        retention: '75%'
      },
      features: [
        'Prime integration',
        'HD/Ultra HD',
        'Alexa voice control',
        'Podcast integration',
        '3D audio'
      ],
      marketShare: 13.3,
      revenue: '$1.9B',
      growth: '+18%'
    }
  ];

  const ourMetrics = {
    name: 'TuneSphere',
    pricing: {
      free: 0,
      premium: 9.99,
      creator: 19.99
    },
    userBase: '2.1M',
    engagement: {
      dailyActive: '1.2M',
      avgSession: '35 min',
      retention: '91%'
    },
    features: [
      'Dynamic pricing',
      'Creator tools',
      'Social features',
      'AI recommendations',
      'Revenue sharing'
    ],
    marketShare: 0.8,
    revenue: '$45M',
    growth: '+156%'
  };

  const comparisonData = [
    {
      metric: 'Average Premium Price',
      us: '$9.99',
      industry: '$10.24',
      status: 'competitive',
      recommendation: 'Consider increasing to $10.99 during peak hours'
    },
    {
      metric: 'User Retention',
      us: '91%',
      industry: '81%',
      status: 'leading',
      recommendation: 'Maintain current engagement strategies'
    },
    {
      metric: 'Average Session Time',
      us: '35 min',
      industry: '27 min',
      status: 'leading',
      recommendation: 'Leverage high engagement for premium upsells'
    },
    {
      metric: 'Market Share',
      us: '0.8%',
      industry: '17.3%',
      status: 'trailing',
      recommendation: 'Focus on user acquisition and retention'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'leading': return 'text-accent';
      case 'competitive': return 'text-primary';
      case 'trailing': return 'text-red-400';
      default: return 'text-text-secondary';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'leading': return <TrendingUp className="w-4 h-4" />;
      case 'competitive': return <TrendingUp className="w-4 h-4" />;
      case 'trailing': return <TrendingDown className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-xl animate-fade-in">
      {/* Header */}
      <div className="text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-sm">
          Competitor Benchmark
        </h1>
        <p className="text-text-secondary text-base sm:text-lg">
          Monitor competitor strategies and identify market opportunities.
        </p>
      </div>

      {/* Key Metrics Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-lg">
        {comparisonData.map((item, index) => (
          <Card key={index} className="p-lg">
            <div className="space-y-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-text-secondary">{item.metric}</h3>
                <div className={getStatusColor(item.status)}>
                  {getStatusIcon(item.status)}
                </div>
              </div>
              <div className="space-y-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-text-secondary">Us</span>
                  <span className="font-bold text-text-primary">{item.us}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-text-secondary">Industry</span>
                  <span className="font-medium text-text-secondary">{item.industry}</span>
                </div>
              </div>
              <div className={`text-xs font-medium ${getStatusColor(item.status)}`}>
                {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Competitor Analysis */}
      <Card className="p-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-lg">
          <h3 className="text-xl font-semibold text-text-primary mb-sm sm:mb-0">
            Competitor Analysis
          </h3>
          <div className="flex space-x-sm">
            <Button
              variant={selectedMetric === 'pricing' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setSelectedMetric('pricing')}
            >
              Pricing
            </Button>
            <Button
              variant={selectedMetric === 'engagement' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setSelectedMetric('engagement')}
            >
              Engagement
            </Button>
            <Button
              variant={selectedMetric === 'features' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setSelectedMetric('features')}
            >
              Features
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-lg">
          {/* Our Platform */}
          <Card className="p-lg bg-primary/5 border border-primary/20">
            <div className="flex items-center space-x-sm mb-lg">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-text-primary">{ourMetrics.name}</h4>
                <p className="text-sm text-primary">Our Platform</p>
              </div>
            </div>

            {selectedMetric === 'pricing' && (
              <div className="space-y-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Free:</span>
                  <span className="font-medium text-text-primary">${ourMetrics.pricing.free}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Premium:</span>
                  <span className="font-medium text-text-primary">${ourMetrics.pricing.premium}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Creator:</span>
                  <span className="font-medium text-text-primary">${ourMetrics.pricing.creator}</span>
                </div>
              </div>
            )}

            {selectedMetric === 'engagement' && (
              <div className="space-y-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Daily Active:</span>
                  <span className="font-medium text-text-primary">{ourMetrics.engagement.dailyActive}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Avg Session:</span>
                  <span className="font-medium text-text-primary">{ourMetrics.engagement.avgSession}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Retention:</span>
                  <span className="font-medium text-accent">{ourMetrics.engagement.retention}</span>
                </div>
              </div>
            )}

            {selectedMetric === 'features' && (
              <div className="space-y-xs">
                {ourMetrics.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-xs">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-text-secondary">{feature}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-lg pt-lg border-t border-primary/20">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Market Share:</span>
                <span className="font-medium text-text-primary">{ourMetrics.marketShare}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Growth:</span>
                <span className="font-medium text-accent">{ourMetrics.growth}</span>
              </div>
            </div>
          </Card>

          {/* Competitors */}
          {competitors.map((competitor, index) => (
            <Card key={index} className="p-lg">
              <div className="flex items-center space-x-sm mb-lg">
                <img 
                  src={competitor.logo} 
                  alt={competitor.name}
                  className="w-10 h-10 rounded-lg"
                />
                <div>
                  <h4 className="font-semibold text-text-primary">{competitor.name}</h4>
                  <p className="text-sm text-text-secondary">{competitor.userBase} users</p>
                </div>
              </div>

              {selectedMetric === 'pricing' && (
                <div className="space-y-sm">
                  {Object.entries(competitor.pricing).map(([tier, price]) => (
                    <div key={tier} className="flex justify-between">
                      <span className="text-text-secondary capitalize">{tier}:</span>
                      <span className="font-medium text-text-primary">${price}</span>
                    </div>
                  ))}
                </div>
              )}

              {selectedMetric === 'engagement' && (
                <div className="space-y-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Daily Active:</span>
                    <span className="font-medium text-text-primary">{competitor.engagement.dailyActive}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Avg Session:</span>
                    <span className="font-medium text-text-primary">{competitor.engagement.avgSession}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Retention:</span>
                    <span className="font-medium text-text-primary">{competitor.engagement.retention}</span>
                  </div>
                </div>
              )}

              {selectedMetric === 'features' && (
                <div className="space-y-xs">
                  {competitor.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-xs">
                      <div className="w-2 h-2 bg-text-secondary rounded-full"></div>
                      <span className="text-sm text-text-secondary">{feature}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-lg pt-lg border-t border-surface">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Market Share:</span>
                  <span className="font-medium text-text-primary">{competitor.marketShare}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Growth:</span>
                  <span className="font-medium text-text-primary">{competitor.growth}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {/* Recommendations */}
      <Card className="p-xl">
        <h3 className="text-xl font-semibold text-text-primary mb-lg">
          Strategic Recommendations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          {comparisonData.map((item, index) => (
            <div key={index} className="p-lg bg-surface rounded-lg">
              <div className="flex items-center justify-between mb-sm">
                <h4 className="font-medium text-text-primary">{item.metric}</h4>
                <div className={getStatusColor(item.status)}>
                  {getStatusIcon(item.status)}
                </div>
              </div>
              <p className="text-sm text-text-secondary">{item.recommendation}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default CompetitorBenchmark;