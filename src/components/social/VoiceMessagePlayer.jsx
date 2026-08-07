import React, { useState, useEffect, useRef } from 'react';
import VoiceVisualizer from './VoiceVisualizer';
import './VoiceMessagePlayer.css';

const VoiceMessagePlayer = ({ fileUrl }) => {
  const [audioBuffer, setAudioBuffer] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const audioContextRef = useRef(null);
  const sourceRef = useRef(null);

  useEffect(() => {
    const fetchAndDecodeAudio = async () => {
      try {
        const response = await fetch(fileUrl);
        const arrayBuffer = await response.arrayBuffer();
        const context = new (window.AudioContext || window.webkitAudioContext)();
        audioContextRef.current = context;
        const buffer = await context.decodeAudioData(arrayBuffer);
        setAudioBuffer(buffer);
      } catch (error) {
        console.error("Failed to load or decode audio file", error);
      }
    };

    if (fileUrl) {
      fetchAndDecodeAudio();
    }

    return () => {
      if (sourceRef.current) {
        sourceRef.current.stop();
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [fileUrl]);

  const handlePlayPause = () => {
    if (isPlaying) {
      if (sourceRef.current) {
        sourceRef.current.stop();
        setIsPlaying(false);
      }
    } else {
      if (audioBuffer) {
        const source = audioContextRef.current.createBufferSource();
        source.buffer = audioBuffer;
        source.playbackRate.value = playbackSpeed;
        source.connect(audioContextRef.current.destination);
        source.onended = () => setIsPlaying(false);
        source.start();
        sourceRef.current = source;
        setIsPlaying(true);
      }
    }
  };

  const handleSpeedChange = (speed) => {
    setPlaybackSpeed(speed);
    if (isPlaying) {
      sourceRef.current.playbackRate.value = speed;
    }
  };

  return (
    <div className="voice-message-player">
      <button onClick={handlePlayPause}>{isPlaying ? 'Pause' : 'Play'}</button>
      <div className="waveform-container">
        {audioBuffer ? (
          <VoiceVisualizer audioBuffer={audioBuffer} />
        ) : (
          <div className="voice-wave" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
        )}
      </div>
      <div className="speed-controls">
        {[0.5, 1, 1.5, 2].map(speed => (
          <button
            key={speed}
            className={playbackSpeed === speed ? 'active' : ''}
            onClick={() => handleSpeedChange(speed)}
          >
            {speed}x
          </button>
        ))}
      </div>
    </div>
  );
};

export default VoiceMessagePlayer;
