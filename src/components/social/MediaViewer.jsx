import React, { useCallback, useEffect, useState } from 'react';
import { TransformWrapper, TransformComponent, useControls } from 'react-zoom-pan-pinch';
import { useSwipeable } from 'react-swipeable';
import './MediaViewer.css';
import VideoPlayer from './VideoPlayer';
import DocumentViewer from './DocumentViewer';

const Controls = () => {
  const { zoomIn, zoomOut, resetTransform } = useControls();
  return (
    <div className="media-viewer-controls">
      <button onClick={() => zoomIn()}>Zoom In</button>
      <button onClick={() => zoomOut()}>Zoom Out</button>
      <button onClick={() => resetTransform()}>Reset</button>
    </div>
  );
};

const MediaViewer = ({ media, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(media.index);
  const currentMedia = media.items[currentIndex];

  const handleNext = useCallback(() => {
    if (currentIndex < media.items.length - 1) {
      setCurrentIndex((value) => value + 1);
    }
  }, [currentIndex, media.items.length]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((value) => value - 1);
    }
  }, [currentIndex]);

  const handlers = useSwipeable({
    onSwipedLeft: () => handleNext(),
    onSwipedRight: () => handlePrev(),
    preventDefaultTouchmoveEvent: true,
    trackMouse: true
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, media.items.length, onClose, handleNext, handlePrev]);

  if (!currentMedia) return null;

  return (
    <div className="media-viewer-backdrop" onClick={onClose}>
      <div className="media-viewer-content" {...handlers} onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>

        {media.items.length > 1 && (
          <>
            <button className="prev-btn" onClick={handlePrev} disabled={currentIndex === 0}>‹</button>
            <button className="next-btn" onClick={handleNext} disabled={currentIndex === media.items.length - 1}>›</button>
          </>
        )}

        {currentMedia.type === 'image' && (
          <TransformWrapper key={currentMedia.id}>
            <Controls />
            <TransformComponent>
              <img src={currentMedia.fileUrl} alt={currentMedia.fileName} />
            </TransformComponent>
          </TransformWrapper>
        )}
        {currentMedia.type === 'video' && <VideoPlayer key={currentMedia.id} src={currentMedia.fileUrl} />}
        {currentMedia.type === 'pdf' && <DocumentViewer key={currentMedia.id} fileUrl={currentMedia.fileUrl} />}
        {/* Other document types will be added later */}
      </div>
    </div>
  );
};

export default MediaViewer;
