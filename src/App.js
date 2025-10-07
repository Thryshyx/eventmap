import './App.css';
import { MapContainer, ImageOverlay } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import mapImage from './map.png';
import InvisibleSquare from './components/InvisibleSquare';
import { useRef, useEffect, useState } from 'react';

function App() {
  const [zoom, setZoom] = useState(0);
  const bounds = [[0, 0], [4563, 7062]];
  const isDev = false;
  const mapRef = useRef(null);

  const setMapZoom = () => {
    setZoom(mapRef?.current?.getZoom());
  }

  const registerZoomListener = () => {
    if (mapRef?.current) {
      mapRef.current.on('zoom', setMapZoom);
    }
  }

  const unregisterZoomListener = () => {
    if (mapRef?.current) {
      mapRef.current.off('zoom', setMapZoom);
    }
  }

  useEffect(() => {
    registerZoomListener();
    return () => {
      unregisterZoomListener();
    };
  }, [mapRef?.current]);

  const areas = [
    {
      id: 1,
      position: [3040, 6584],
      width: 90,
      height: 342,
      title: 'Event 1',
      description: 'This is the first event area',
      videoLink: null
    },
    {
      id: 2,
      position: [384, 2900],
      width: 302,
      height: 100,
      title: 'Event 2',
      description: 'xdddd',
      videoLink: null
    },
  ];

  return (
    <div className="App">
      <MapContainer
        ref={mapRef}
        className='map'
        center={[500, 500]}
        zoom={0}
        scrollWheelZoom={true}
        crs={L.CRS.Simple}
        maxZoom={3}
        minZoom={-2}>
        <ImageOverlay
          url={mapImage}
          bounds={bounds}
        />
        {areas.map((area) => (
          <InvisibleSquare key={area.id} data={area} isDev={isDev} zoom={zoom} />
        ))}
      </MapContainer>
    </div>
  );
}

export default App;
