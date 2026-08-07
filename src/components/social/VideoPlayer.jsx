import React, { useState, useRef, useEffect } from 'react';
import './VideoPlayer.css';

const VideoPlayer = ({ src }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleProgress = () => {
    const video = videoRef.current;
    setProgress((video.currentTime / video.duration) * 100);
  };

  const handleSeek = (e) => {
    const video = videoRef.current;
    video.currentTime = (e.target.value / 100) * video.duration;
  };

  const handleVolumeChange = (e) => {
    const video = videoRef.current;
    video.volume = e.target.value;
    setVolume(e.target.value);
  };

  const handleSpeedChange = (speed) => {
    const video = videoRef.current;
    video.playbackRate = speed;
    setPlaybackSpeed(speed);
  };

  useEffect(() => {
    const video = videoRef.current;
    video.addEventListener('timeupdate', handleProgress);
    return () => {
      video.removeEventListener('timeupdate', handleProgress);
    };
  }, []);

  return (
    <div className="video-player-container">
      <video ref={videoRef} src={src} autoPlay onClick={togglePlayPause} />
      <div className="video-controls">
        <button onClick={togglePlayPause}>{isPlaying ? 'Pause' : 'Play'}</button>
        <input type="range" min="0" max="100" value={progress} onChange={handleSeek} />
        <input type="range" min="0" max="1" step="0.1" value={volume} onChange={handleVolumeChange} />
        <div className="speed-controls">
          {[0.5, 1, 1.5, 2].map(speed => (
            <button key={speed} className={playbackSpeed === speed ? 'active' : ''} onClick={() => handleSpeedChange(speed)}>
              {speed}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
