import React, { useRef, useEffect } from 'react';
import './VoiceVisualizer.css';

const VoiceVisualizer = ({ audioContext, sourceNode, isRecording, audioBuffer }) => {
  const canvasRef = useRef(null);
  const animationFrameId = useRef(null);

  useEffect(() => {
    if (audioBuffer) {
      drawAudioBuffer(audioBuffer);
    } else if (audioContext && sourceNode && isRecording) {
      visualizeStream();
    }

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps, no-use-before-define
  }, [audioBuffer, audioContext, isRecording, sourceNode, visualizeStream]);

  const drawAudioBuffer = (buffer) => {
    const canvas = canvasRef.current;
    const canvasCtx = canvas.getContext('2d');
    const data = buffer.getChannelData(0);
    const sliceWidth = canvas.width * 1.0 / data.length;
    
    canvasCtx.lineWidth = 2;
    canvasCtx.strokeStyle = 'rgb(165 180 252)';
    canvasCtx.fillStyle = 'rgb(249 250 251)';
    canvasCtx.fillRect(0, 0, canvas.width, canvas.height);
    
    canvasCtx.beginPath();
    let x = 0;
    
    for (let i = 0; i < data.length; i++) {
      const v = (data[i] + 1) / 2;
      const y = v * canvas.height;
      if (i === 0) {
        canvasCtx.moveTo(x, y);
      } else {
        canvasCtx.lineTo(x, y);
      }
      x += sliceWidth;
    }
    
    canvasCtx.lineTo(canvas.width, canvas.height / 2);
    canvasCtx.stroke();
  };

  const visualizeStream = React.useCallback(() => {
    if (!audioContext || !sourceNode || !isRecording) {
        if (animationFrameId.current) {
          cancelAnimationFrame(animationFrameId.current);
        }
        return;
      }
  
      const canvas = canvasRef.current;
      const canvasCtx = canvas.getContext('2d');
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 2048;
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
  
      sourceNode.connect(analyser);
  
      const draw = () => {
        animationFrameId.current = requestAnimationFrame(draw);
  
        analyser.getByteTimeDomainData(dataArray);
  
        canvasCtx.fillStyle = 'rgb(249 250 251)';
        canvasCtx.fillRect(0, 0, canvas.width, canvas.height);
  
        canvasCtx.lineWidth = 2;
        canvasCtx.strokeStyle = 'rgb(165 180 252)';
  
        canvasCtx.beginPath();
  
        const sliceWidth = canvas.width * 1.0 / bufferLength;
        let x = 0;
  
        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0;
          const y = v * canvas.height / 2;
  
          if (i === 0) {
            canvasCtx.moveTo(x, y);
          } else {
            canvasCtx.lineTo(x, y);
          }
  
          x += sliceWidth;
        }
  
        canvasCtx.lineTo(canvas.width, canvas.height / 2);
        canvasCtx.stroke();
      };
  
      draw();
  
      return () => {
        cancelAnimationFrame(animationFrameId.current);
        if (sourceNode) {
          sourceNode.disconnect();
        }
      };
  }, [audioContext, isRecording, sourceNode]);

  return <canvas ref={canvasRef} className="voice-visualizer" width="300" height="50" />;
};

export default VoiceVisualizer;
