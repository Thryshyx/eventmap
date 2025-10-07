import './App.css';
import { MapContainer, ImageOverlay } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import mapImage from './map.png';
import InvisibleSquare from './components/InvisibleSquare';

function App() {
  const bounds = [[0, 0], [4563, 7062]];
  const isDev = true;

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
        <div className='map-container'>
          <InvisibleSquare isDev={isDev} />
          <ImageOverlay
            url={mapImage}
            bounds={bounds}
          />
        </div>

      </MapContainer>
      
    </div>
  );
}

export default App;
