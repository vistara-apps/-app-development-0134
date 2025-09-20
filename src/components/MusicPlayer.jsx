import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Heart, Share2, MoreHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Card from './ui/Card';
import Button from './ui/Button';

const MusicPlayer = () => {
  const { state, dispatch } = useApp();
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

  const tracks = [
    {
      id: 1,
      title: 'Neon Dreams',
      artist: 'SynthWave Collective',
      album: 'Digital Nights',
      genre: 'Electronic',
      duration: '3:45',
      streamUrl: '#',
      cover: '/api/placeholder/300/300',
      price: 0.99,
      likes: 1247,
      streams: '12.4K'
    },
    {
      id: 2,
      title: 'Digital Horizon',
      artist: 'CyberSound',
      album: 'Future Bass',
      genre: 'Electronic',
      duration: '4:12',
      streamUrl: '#',
      cover: '/api/placeholder/300/300',
      price: 1.49,
      likes: 892,
      streams: '8.7K'
    },
    {
      id: 3,
      title: 'Electric Pulse',
      artist: 'Bass Frequency',
      album: 'Voltage',
      genre: 'EDM',
      duration: '3:28',
      streamUrl: '#',
      cover: '/api/placeholder/300/300',
      price: 0.79,
      likes: 2103,
      streams: '15.2K'
    }
  ];

  const currentTrack = tracks[currentTrackIndex];

  const togglePlay = () => {
    dispatch({ type: 'TOGGLE_PLAYING' });
    dispatch({ type: 'SET_CURRENT_TRACK', payload: currentTrack });
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
  };

  return (
    <div className="space-y-xl animate-fade-in">
      {/* Now Playing */}
      <Card className="p-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
          {/* Album Art & Info */}
          <div className="text-center lg:text-left">
            <div className="w-64 h-64 mx-auto lg:mx-0 rounded-xl overflow-hidden shadow-modal mb-lg">
              <img 
                src={currentTrack.cover} 
                alt={currentTrack.title}
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-2xl font-bold text-text-primary mb-sm">{currentTrack.title}</h2>
            <p className="text-lg text-text-secondary mb-xs">{currentTrack.artist}</p>
            <p className="text-sm text-text-secondary">{currentTrack.album} • {currentTrack.genre}</p>
          </div>

          {/* Player Controls */}
          <div className="flex flex-col justify-center space-y-lg">
            {/* Progress Bar */}
            <div className="space-y-sm">
              <div className="w-full bg-surface rounded-full h-2">
                <div className="bg-primary h-2 rounded-full w-1/3"></div>
              </div>
              <div className="flex justify-between text-sm text-text-secondary">
                <span>1:15</span>
                <span>{currentTrack.duration}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center space-x-lg">
              <Button 
                variant="outline" 
                size="sm"
                onClick={prevTrack}
                className="w-12 h-12 rounded-full"
              >
                <SkipBack className="w-5 h-5" />
              </Button>
              
              <Button 
                variant="primary"
                onClick={togglePlay}
                className="w-16 h-16 rounded-full"
              >
                {state.isPlaying ? (
                  <Pause className="w-6 h-6" />
                ) : (
                  <Play className="w-6 h-6 ml-1" />
                )}
              </Button>
              
              <Button 
                variant="outline" 
                size="sm"
                onClick={nextTrack}
                className="w-12 h-12 rounded-full"
              >
                <SkipForward className="w-5 h-5" />
              </Button>
            </div>

            {/* Track Actions */}
            <div className="flex items-center justify-center space-x-lg">
              <Button variant="outline" size="sm">
                <Heart className="w-4 h-4 mr-xs" />
                {currentTrack.likes}
              </Button>
              
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-xs" />
                Share
              </Button>
              
              <Button variant="primary" size="sm">
                Buy ${currentTrack.price}
              </Button>
            </div>

            {/* Track Stats */}
            <div className="text-center space-y-sm">
              <p className="text-text-secondary text-sm">{currentTrack.streams} streams</p>
              <div className="flex items-center justify-center space-x-xs">
                <span className="w-2 h-2 bg-accent rounded-full"></span>
                <span className="text-sm text-text-secondary">Dynamic pricing active</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Track List */}
      <Card className="p-xl">
        <h3 className="text-xl font-semibold text-text-primary mb-lg">Playlist</h3>
        <div className="space-y-sm">
          {tracks.map((track, index) => (
            <div 
              key={track.id}
              onClick={() => setCurrentTrackIndex(index)}
              className={`flex items-center space-x-lg p-lg rounded-lg cursor-pointer transition-colors ${
                index === currentTrackIndex 
                  ? 'bg-primary/10 border border-primary/20' 
                  : 'hover:bg-surface'
              }`}
            >
              <div className="w-12 h-12 rounded-lg overflow-hidden">
                <img src={track.cover} alt={track.title} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className={`font-medium truncate ${
                  index === currentTrackIndex ? 'text-primary' : 'text-text-primary'
                }`}>
                  {track.title}
                </p>
                <p className="text-sm text-text-secondary truncate">
                  {track.artist} • {track.duration}
                </p>
              </div>
              
              <div className="text-right">
                <p className="font-medium text-text-primary">${track.price}</p>
                <p className="text-sm text-text-secondary">{track.streams}</p>
              </div>
              
              <Button variant="outline" size="sm">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default MusicPlayer;