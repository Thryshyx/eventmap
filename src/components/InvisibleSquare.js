import { useState, useRef, useEffect } from 'react';

export default function InvisibleSquare({ isDev = false }) {
  const [showPopup, setShowPopup] = useState(false);
  const [position, setPosition] = useState({ top: 1200, left: 300 });
  const [size, setSize] = useState({ width: 100, height: 100 });
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const resizeStart = useRef({ x: 0, y: 0, width: 0, height: 0, top: 0, left: 0 });

  useEffect(() => {
    if (!isDev) return;

    const handleMouseMove = (e) => {
      if (isDragging) {
        setPosition({
          top: e.clientY - dragOffset.current.y - size.height / 2,
          left: e.clientX - dragOffset.current.x - size.width / 2
        });
      } else if (isResizing) {
        const deltaX = e.clientX - resizeStart.current.x;
        const deltaY = e.clientY - resizeStart.current.y;
        const newWidth = Math.max(50, resizeStart.current.width + deltaX * 2);
        const newHeight = Math.max(50, resizeStart.current.height + deltaY * 2);
        
        const widthDiff = newWidth - resizeStart.current.width;
        const heightDiff = newHeight - resizeStart.current.height;
        
        setSize({
          width: newWidth,
          height: newHeight
        });
        
        setPosition({
          top: resizeStart.current.top - heightDiff / 2,
          left: resizeStart.current.left - widthDiff / 2
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDev, isDragging, isResizing]);

  const handleMouseDownDrag = (e) => {
    if (!isDev) return;
    e.preventDefault();
    setIsDragging(true);
    const centerX = position.left + size.width / 2;
    const centerY = position.top + size.height / 2;
    dragOffset.current = {
      x: e.clientX - centerX,
      y: e.clientY - centerY
    };
  };

  const handleMouseDownResize = (e) => {
    if (!isDev) return;
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);
    resizeStart.current = {
      x: e.clientX,
      y: e.clientY,
      width: size.width,
      height: size.height,
      top: position.top,
      left: position.left
    };
  };

  const style = isDev ? {
    top: position.top,
    left: position.left,
    width: size.width,
    height: size.height
  } : {};

  return (
    <div
      className={`invisible-square ${isDev ? 'dev-mode' : ''}`}
      style={style}
      onMouseEnter={() => !isDev && setShowPopup(true)}
      onMouseLeave={() => !isDev && setShowPopup(false)}
      onMouseDown={isDev ? handleMouseDownDrag : undefined}
    >
      {!isDev && showPopup && (
        <div className="popup">
          <h3>Event Info</h3>
          <p>This is a popup that appears on hover</p>
        </div>
      )}
      
      {isDev && (
        <>
          <div className="dev-info">
            <div>top: {Math.round(position.top)}px</div>
            <div>left: {Math.round(position.left)}px</div>
            <div>width: {Math.round(size.width)}px</div>
            <div>height: {Math.round(size.height)}px</div>
          </div>
          <div 
            className="resize-handle"
            onMouseDown={handleMouseDownResize}
          />
        </>
      )}
    </div>
  );
}
