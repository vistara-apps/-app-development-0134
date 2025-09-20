import React, { useState } from 'react';
import { TrendingUp, Users, Clock, DollarSign, Settings, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Card from './ui/Card';
import Button from './ui/Button';

const PricingEngine = () => {
  const { state, dispatch } = useApp();
  const [selectedTier, setSelectedTier] = useState('premium');

  const dynamicFactors = [
    {
      name: 'User Engagement',
      value: state.user.engagementScore,
      impact: '+15%',
      trend: 'up',
      description: 'High user engagement detected'
    },
    {
      name: 'Time of Day',
      value: 'Peak Hours',
      impact: '+8%',
      trend: 'up',
      description: 'Prime listening time (7-9 PM)'
    },
    {
      name: 'Competitor Analysis',
      value: 'Below Average',
      impact: '-5%',
      trend: 'down',
      description: 'Spotify pricing 12% higher'
    },
    {
      name: 'Demand Level',
      value: 'High',
      impact: '+20%',
      trend: 'up',
      description: 'New user signups +45% this week'
    }
  ];

  const pricingRules = [
    {
      id: 'engagement',
      name: 'Engagement-Based Pricing',
      description: 'Adjust prices based on user engagement scores',
      enabled: true,
      multiplier: 1.15,
      threshold: 80
    },
    {
      id: 'demand',
      name: 'Demand Surge Pricing',
      description: 'Increase prices during high-demand periods',
      enabled: true,
      multiplier: 1.20,
      threshold: 100
    },
    {
      id: 'competitor',
      name: 'Competitive Pricing',
      description: 'Match or beat competitor pricing automatically',
      enabled: false,
      multiplier: 0.95,
      threshold: 0
    },
    {
      id: 'loyalty',
      name: 'Loyalty Discounts',
      description: 'Reduce prices for long-term subscribers',
      enabled: true,
      multiplier: 0.90,
      threshold: 6
    }
  ];

  const [rules, setRules] = useState(pricingRules);

  const toggleRule = (ruleId) => {
    setRules(prev => prev.map(rule => 
      rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule
    ));
  };

  const calculateDynamicPrice = (baseTier) => {
    let multiplier = 1.0;
    
    rules.forEach(rule => {
      if (rule.enabled) {
        switch (rule.id) {
          case 'engagement':
            if (state.user.engagementScore >= rule.threshold) {
              multiplier *= rule.multiplier;
            }
            break;
          case 'demand':
            multiplier *= rule.multiplier;
            break;
          case 'competitor':
            multiplier *= rule.multiplier;
            break;
          case 'loyalty':
            multiplier *= rule.multiplier;
            break;
        }
      }
    });

    return (baseTier.price * multiplier).toFixed(2);
  };

  const selectedTierData = state.pricingTiers.find(tier => tier.tierId === selectedTier);
  const dynamicPrice = calculateDynamicPrice(selectedTierData);

  return (
    <div className="space-y-xl animate-fade-in">
      {/* Header */}
      <div className="text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-sm">
          Dynamic Pricing Engine
        </h1>
        <p className="text-text-secondary text-base sm:text-lg">
          Optimize your pricing strategy with real-time market intelligence.
        </p>
      </div>

      {/* Current Pricing Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-xl">
        {state.pricingTiers.map((tier) => {
          const dynamicPrice = calculateDynamicPrice(tier);
          const priceChange = ((dynamicPrice - tier.price) / tier.price * 100).toFixed(1);
          
          return (
            <Card 
              key={tier.tierId}
              className={`p-xl cursor-pointer transition-all ${
                selectedTier === tier.tierId 
                  ? 'ring-2 ring-primary bg-primary/5' 
                  : 'hover:bg-surface/50'
              }`}
              onClick={() => setSelectedTier(tier.tierId)}
            >
              <div className="text-center">
                <h3 className="text-xl font-semibold text-text-primary mb-sm">{tier.name}</h3>
                <div className="mb-lg">
                  <div className="flex items-center justify-center space-x-sm">
                    <span className="text-3xl font-bold text-text-primary">${dynamicPrice}</span>
                    <span className="text-sm text-text-secondary line-through">${tier.price}</span>
                  </div>
                  <div className={`text-sm font-medium ${
                    priceChange > 0 ? 'text-accent' : 'text-red-400'
                  }`}>
                    {priceChange > 0 ? '+' : ''}{priceChange}% from base
                  </div>
                </div>
                
                <div className="space-y-sm text-left">
                  {tier.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-sm">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <span className="text-sm text-text-secondary">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-xl">
        {/* Dynamic Factors */}
        <Card className="p-xl">
          <h3 className="text-xl font-semibold text-text-primary mb-lg flex items-center">
            <TrendingUp className="w-5 h-5 mr-sm text-primary" />
            Dynamic Pricing Factors
          </h3>
          
          <div className="space-y-lg">
            {dynamicFactors.map((factor, index) => (
              <div key={index} className="p-lg bg-surface rounded-lg">
                <div className="flex items-center justify-between mb-sm">
                  <h4 className="font-medium text-text-primary">{factor.name}</h4>
                  <div className={`flex items-center space-x-xs ${
                    factor.trend === 'up' ? 'text-accent' : 'text-red-400'
                  }`}>
                    <span className="text-sm font-medium">{factor.impact}</span>
                    <TrendingUp className={`w-4 h-4 ${
                      factor.trend === 'down' ? 'rotate-180' : ''
                    }`} />
                  </div>
                </div>
                <div className="mb-sm">
                  <span className="text-text-primary font-medium">{factor.value}</span>
                </div>
                <p className="text-sm text-text-secondary">{factor.description}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Pricing Rules */}
        <Card className="p-xl">
          <h3 className="text-xl font-semibold text-text-primary mb-lg flex items-center">
            <Settings className="w-5 h-5 mr-sm text-primary" />
            Pricing Rules
          </h3>
          
          <div className="space-y-lg">
            {rules.map((rule) => (
              <div key={rule.id} className="p-lg bg-surface rounded-lg">
                <div className="flex items-center justify-between mb-sm">
                  <h4 className="font-medium text-text-primary">{rule.name}</h4>
                  <button
                    onClick={() => toggleRule(rule.id)}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      rule.enabled ? 'bg-primary' : 'bg-gray-600'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      rule.enabled ? 'translate-x-6' : 'translate-x-0.5'
                    }`}></div>
                  </button>
                </div>
                <p className="text-sm text-text-secondary mb-sm">{rule.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">
                    Multiplier: {rule.multiplier}x
                  </span>
                  {rule.threshold > 0 && (
                    <span className="text-text-secondary">
                      Threshold: {rule.threshold}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Pricing Simulation */}
      <Card className="p-xl">
        <h3 className="text-xl font-semibold text-text-primary mb-lg flex items-center">
          <Zap className="w-5 h-5 mr-sm text-accent" />
          Pricing Simulation for {selectedTierData?.name}
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          <div className="space-y-sm">
            <label className="block text-sm font-medium text-text-secondary">
              Base Price
            </label>
            <div className="text-2xl font-bold text-text-primary">
              ${selectedTierData?.price}
            </div>
          </div>
          
          <div className="space-y-sm">
            <label className="block text-sm font-medium text-text-secondary">
              Dynamic Price
            </label>
            <div className="text-2xl font-bold text-primary">
              ${dynamicPrice}
            </div>
          </div>
          
          <div className="space-y-sm">
            <label className="block text-sm font-medium text-text-secondary">
              Revenue Impact
            </label>
            <div className="text-2xl font-bold text-accent">
              +{(((dynamicPrice - selectedTierData?.price) / selectedTierData?.price) * 100).toFixed(1)}%
            </div>
          </div>
        </div>
        
        <div className="mt-lg flex flex-col sm:flex-row gap-lg">
          <Button 
            variant="primary" 
            className="flex-1"
            onClick={() => {
              dispatch({
                type: 'UPDATE_PRICING',
                payload: {
                  tierId: selectedTier,
                  updates: { price: parseFloat(dynamicPrice) }
                }
              });
            }}
          >
            Apply Dynamic Pricing
          </Button>
          <Button variant="outline" className="flex-1">
            Schedule Price Change
          </Button>
          <Button variant="outline" className="flex-1">
            Export Report
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default PricingEngine;