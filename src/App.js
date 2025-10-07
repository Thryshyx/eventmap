import './App.css';
import { MapContainer, ImageOverlay } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import mapImage from './map.png';
import InvisibleSquare from './components/InvisibleSquare';

function App() {
  const bounds = [[0, 0], [4563, 7062]];
  const isDev = false;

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
  ];

  return (
    <div className="App">
      <MapContainer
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
          <InvisibleSquare key={area.id} data={area} isDev={isDev} />
        ))}
      </MapContainer>
    </div>
  );
}

export default App;
