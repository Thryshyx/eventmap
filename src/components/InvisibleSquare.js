import { Marker } from 'react-leaflet';
import { useState, useRef, useEffect } from 'react';
import L from 'leaflet';

function getZoom(zoom){
  console.log("zoom", zoom);
  switch(zoom){
    case -2:
      return 1;
    case -1:
      return 2;
    case 0:
      return 4;
    case 1:
      return 8;
    case 2:
      return 16;
    case 3:
      return 32;
  }
}

export default function InvisibleSquare({ data, isDev, zoom }) {
  const { position: initialPosition, width: initialWidth, height: initialHeight, title, description } = data;
  
  const [showPopup, setShowPopup] = useState(false);
  const [position, setPosition] = useState(initialPosition);
  const [size, setSize] = useState({ width: initialWidth, height: initialHeight });
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const resizeStart = useRef({ x: 0, y: 0, width: 0, height: 0, position: [0, 0] });
  const mapRef = useRef(null);

  useEffect(() => {
    const realZoom = getZoom(zoom);
    const newWidth = initialWidth * realZoom;
    const newHeight = initialHeight * realZoom;
    setSize({ width: newWidth, height: newHeight });
  }, [zoom]);

  useEffect(() => {
    if (!isDev) return;

    const handleMouseMove = (e) => {
      if (isDragging && mapRef.current) {
        const containerPoint = L.point(e.clientX - dragOffset.current.x, e.clientY - dragOffset.current.y);
        const newPos = mapRef.current.containerPointToLatLng(containerPoint);
        setPosition([newPos.lat, newPos.lng]);
      } else if (isResizing) {
        const deltaX = e.clientX - resizeStart.current.x;
        const deltaY = e.clientY - resizeStart.current.y;
        const newWidth = Math.max(50, resizeStart.current.width + deltaX * 2);
        const newHeight = Math.max(50, resizeStart.current.height + deltaY * 2);
        
        setSize({
          width: newWidth,
          height: newHeight
        });
      }
    };

    const handleMouseUp = () => {
      if (isDragging || isResizing) {
        console.log('Position:', position, 'Width:', size.width, 'Height:', size.height);
      }
      setIsDragging(false);
      setIsResizing(false);
      
      if (mapRef.current) {
        mapRef.current.dragging.enable();
      }
    };

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDev, isDragging, isResizing, position, size, zoom]);

  const customDivIcon = L.divIcon({
    className: 'custom-invisible-square',
    html: isDev ? `
      <div class="square-area dev-mode" style="width: ${size.width}px; height: ${size.height}px;">
        <div class="dev-info">
          <div>lat: ${Math.round(position[0])}</div>
          <div>lng: ${Math.round(position[1])}</div>
          <div>width: ${Math.round(size.width)}px</div>
          <div>height: ${Math.round(size.height)}px</div>
        </div>
        <div class="resize-handle"></div>
      </div>
    ` : `
      <div class="square-area" style="width: ${size.width}px; height: ${size.height}px;">
        <div class="square-popup">
          <h3>${title}</h3>
          <p>${description}</p>
        </div>
      </div>
    `,
    iconSize: [size.width, size.height],
    iconAnchor: [size.width / 2, size.height / 2],
  });

  const eventHandlers = isDev ? {
    mousedown: (e) => {
      const target = e.originalEvent.target;
      const map = e.target._map;
      mapRef.current = map;
      
      e.originalEvent.preventDefault();
      e.originalEvent.stopPropagation();
      
      map.dragging.disable();
      
      if (target.classList.contains('resize-handle')) {
        setIsResizing(true);
        resizeStart.current = {
          x: e.originalEvent.clientX,
          y: e.originalEvent.clientY,
          width: size.width,
          height: size.height,
          position: position
        };
      } else {
        setIsDragging(true);
        const markerPoint = map.latLngToContainerPoint(position);
        dragOffset.current = {
          x: e.originalEvent.clientX - markerPoint.x,
          y: e.originalEvent.clientY - markerPoint.y
        };
      }
    }
  } : {
    mousedown: () => setShowPopup(showPopup),
    mouseout: () => setShowPopup(false)
  };

  return <Marker position={position} icon={customDivIcon} eventHandlers={eventHandlers} />;
}
