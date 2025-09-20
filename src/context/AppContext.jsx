import React, { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

const initialState = {
  user: {
    userId: 'user_123',
    fName: 'Alex',
    handle: '@alexmusic',
    profilePicUrl: '/api/placeholder/40/40',
    walletAddress: '0x123...abc',
    engagementScore: 85,
    subscriptionTier: 'premium'
  },
  currentTrack: null,
  isPlaying: false,
  pricingTiers: [
    {
      tierId: 'free',
      name: 'Free',
      price: 0,
      features: ['Limited skips', 'Ads included', 'Basic quality'],
      usageLimits: { skips: 6, hours: 40 },
      dynamicPricingRules: null
    },
    {
      tierId: 'premium',
      name: 'Premium',
      price: 9.99,
      features: ['Unlimited skips', 'Ad-free', 'High quality', 'Offline play'],
      usageLimits: null,
      dynamicPricingRules: { basePrice: 9.99, multiplier: 1.0 }
    },
    {
      tierId: 'creator',
      name: 'Creator Pro',
      price: 19.99,
      features: ['All Premium features', 'Analytics dashboard', 'Revenue sharing', 'Early access'],
      usageLimits: null,
      dynamicPricingRules: { basePrice: 19.99, multiplier: 1.2 }
    }
  ]
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_CURRENT_TRACK':
      return { ...state, currentTrack: action.payload };
    case 'TOGGLE_PLAYING':
      return { ...state, isPlaying: !state.isPlaying };
    case 'UPDATE_PRICING':
      return { 
        ...state, 
        pricingTiers: state.pricingTiers.map(tier => 
          tier.tierId === action.payload.tierId 
            ? { ...tier, ...action.payload.updates }
            : tier
        )
      };
    case 'UPDATE_USER_ENGAGEMENT':
      return {
        ...state,
        user: { ...state.user, engagementScore: action.payload }
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}