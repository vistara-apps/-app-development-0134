import React, { useState } from 'react';
import { Plus, Users, BarChart3, MessageSquare, Target, TrendingUp } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Modal from './ui/Modal';

const ValidationSuite = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  const campaigns = [
    {
      id: 1,
      title: 'Premium Tier Price Sensitivity',
      description: 'Testing user willingness to pay $11.99 vs $9.99 for premium features',
      targetAudience: 'Free tier users (30+ days)',
      status: 'active',
      creationDate: '2024-01-15',
      responses: 247,
      targetResponses: 500,
      insights: {
        avgWillingness: 7.2,
        priceAcceptance: 68,
        topFeatures: ['Ad-free listening', 'Offline downloads', 'High quality audio']
      }
    },
    {
      id: 2,
      title: 'Creator Tools Feature Validation',
      description: 'Gauging demand for advanced analytics and revenue sharing features',
      targetAudience: 'Content creators',
      status: 'completed',
      creationDate: '2024-01-08',
      responses: 156,
      targetResponses: 150,
      insights: {
        avgWillingness: 8.1,
        priceAcceptance: 78,
        topFeatures: ['Revenue analytics', 'Fan engagement tools', 'Promotional features']
      }
    },
    {
      id: 3,
      title: 'Social Features Priority',
      description: 'Understanding which social features users value most',
      targetAudience: 'All active users',
      status: 'draft',
      creationDate: '2024-01-20',
      responses: 0,
      targetResponses: 1000,
      insights: null
    }
  ];

  const [newCampaign, setNewCampaign] = useState({
    title: '',
    description: '',
    targetAudience: '',
    questions: [
      {
        type: 'rating',
        question: 'How likely are you to pay for this feature?',
        scale: 10
      }
    ]
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-accent bg-accent/10';
      case 'completed': return 'text-primary bg-primary/10';
      case 'draft': return 'text-text-secondary bg-surface';
      default: return 'text-text-secondary bg-surface';
    }
  };

  const handleCreateCampaign = () => {
    console.log('Creating campaign:', newCampaign);
    setShowCreateModal(false);
    setNewCampaign({
      title: '',
      description: '',
      targetAudience: '',
      questions: [
        {
          type: 'rating',
          question: 'How likely are you to pay for this feature?',
          scale: 10
        }
      ]
    });
  };

  return (
    <div className="space-y-xl animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-sm">
            Customer Validation Suite
          </h1>
          <p className="text-text-secondary text-base sm:text-lg">
            Validate features and pricing with your community before launch.
          </p>
        </div>
        <Button 
          variant="primary" 
          onClick={() => setShowCreateModal(true)}
          className="mt-lg sm:mt-0"
        >
          <Plus className="w-4 h-4 mr-xs" />
          New Campaign
        </Button>
      </div>

      {/* Campaign Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-lg">
        <Card className="p-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm mb-xs">Active Campaigns</p>
              <p className="text-2xl font-bold text-text-primary">
                {campaigns.filter(c => c.status === 'active').length}
              </p>
            </div>
            <div className="p-sm rounded-lg bg-accent/10 text-accent">
              <Target className="w-5 h-5" />
            </div>
          </div>
        </Card>

        <Card className="p-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm mb-xs">Total Responses</p>
              <p className="text-2xl font-bold text-text-primary">
                {campaigns.reduce((sum, c) => sum + c.responses, 0)}
              </p>
            </div>
            <div className="p-sm rounded-lg bg-primary/10 text-primary">
              <Users className="w-5 h-5" />
            </div>
          </div>
        </Card>

        <Card className="p-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm mb-xs">Avg Willingness Score</p>
              <p className="text-2xl font-bold text-text-primary">7.6</p>
            </div>
            <div className="p-sm rounded-lg bg-accent/10 text-accent">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
        </Card>

        <Card className="p-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm mb-xs">Feature Acceptance</p>
              <p className="text-2xl font-bold text-text-primary">73%</p>
            </div>
            <div className="p-sm rounded-lg bg-primary/10 text-primary">
              <BarChart3 className="w-5 h-5" />
            </div>
          </div>
        </Card>
      </div>

      {/* Campaigns List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
        {campaigns.map((campaign) => (
          <Card key={campaign.id} className="p-xl">
            <div className="flex items-start justify-between mb-lg">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-text-primary mb-sm">
                  {campaign.title}
                </h3>
                <p className="text-text-secondary text-sm mb-sm">
                  {campaign.description}
                </p>
                <div className="flex items-center space-x-lg">
                  <span className={`text-xs px-sm py-1 rounded-full ${getStatusColor(campaign.status)}`}>
                    {campaign.status}
                  </span>
                  <span className="text-xs text-text-secondary">
                    Target: {campaign.targetAudience}
                  </span>
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="mb-lg">
              <div className="flex justify-between text-sm mb-xs">
                <span className="text-text-secondary">Progress</span>
                <span className="text-text-primary">
                  {campaign.responses}/{campaign.targetResponses} responses
                </span>
              </div>
              <div className="w-full bg-surface rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full"
                  style={{ width: `${Math.min((campaign.responses / campaign.targetResponses) * 100, 100)}%` }}
                ></div>
              </div>
            </div>

            {/* Insights */}
            {campaign.insights && (
              <div className="space-y-sm mb-lg">
                <h4 className="font-medium text-text-primary">Key Insights</h4>
                <div className="grid grid-cols-2 gap-sm text-sm">
                  <div>
                    <span className="text-text-secondary">Willingness Score:</span>
                    <span className="ml-xs font-medium text-text-primary">
                      {campaign.insights.avgWillingness}/10
                    </span>
                  </div>
                  <div>
                    <span className="text-text-secondary">Price Acceptance:</span>
                    <span className="ml-xs font-medium text-text-primary">
                      {campaign.insights.priceAcceptance}%
                    </span>
                  </div>
                </div>
                <div>
                  <span className="text-text-secondary text-sm">Top Requested Features:</span>
                  <div className="mt-xs space-y-xs">
                    {campaign.insights.topFeatures.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-xs">
                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                        <span className="text-sm text-text-primary">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex space-x-sm">
              {campaign.status === 'active' && (
                <>
                  <Button variant="primary" size="sm" className="flex-1">
                    View Results
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Share
                  </Button>
                </>
              )}
              {campaign.status === 'completed' && (
                <>
                  <Button variant="primary" size="sm" className="flex-1">
                    Full Report
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Export Data
                  </Button>
                </>
              )}
              {campaign.status === 'draft' && (
                <>
                  <Button variant="primary" size="sm" className="flex-1">
                    Launch Campaign
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Edit
                  </Button>
                </>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Create Campaign Modal */}
      <Modal 
        isOpen={showCreateModal} 
        onClose={() => setShowCreateModal(false)}
        title="Create New Validation Campaign"
      >
        <div className="space-y-lg">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-sm">
              Campaign Title
            </label>
            <input
              type="text"
              className="w-full px-lg py-sm bg-surface border border-surface rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="e.g., Premium Feature Pricing Test"
              value={newCampaign.title}
              onChange={(e) => setNewCampaign({...newCampaign, title: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-sm">
              Description
            </label>
            <textarea
              className="w-full px-lg py-sm bg-surface border border-surface rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              rows="3"
              placeholder="Describe what you want to validate..."
              value={newCampaign.description}
              onChange={(e) => setNewCampaign({...newCampaign, description: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-sm">
              Target Audience
            </label>
            <select
              className="w-full px-lg py-sm bg-surface border border-surface rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              value={newCampaign.targetAudience}
              onChange={(e) => setNewCampaign({...newCampaign, targetAudience: e.target.value})}
            >
              <option value="">Select audience...</option>
              <option value="all">All users</option>
              <option value="free">Free tier users</option>
              <option value="premium">Premium subscribers</option>
              <option value="creators">Content creators</option>
              <option value="new">New users (< 30 days)</option>
            </select>
          </div>

          <div className="flex space-x-sm pt-lg">
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={() => setShowCreateModal(false)}
            >
              Cancel
            </Button>
            <Button 
              variant="primary" 
              className="flex-1"
              onClick={handleCreateCampaign}
              disabled={!newCampaign.title || !newCampaign.description || !newCampaign.targetAudience}
            >
              Create Campaign
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ValidationSuite;