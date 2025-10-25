import { useState, useRef, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMap } from 'react-leaflet';
import { Map as LeafletMap, LatLngExpression, Icon } from 'leaflet';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Globe, Building2, Landmark, RotateCcw } from 'lucide-react';
import { locations, worldView, type Location } from '@shared/schema';
import saudiArabiaGeoJSON from '@/data/saudi-arabia.json';
import 'leaflet/dist/leaflet.css';

const customIcons = {
  country: new Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/2776/2776067.png',
    iconSize: [48, 48],
    iconAnchor: [24, 48],
    popupAnchor: [0, -48],
    className: 'custom-marker-icon'
  }),
  city: new Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -40],
    className: 'custom-marker-icon'
  }),
  landmark: new Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/3448/3448339.png',
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
    className: 'custom-marker-icon'
  })
};

function MapController({ target }: { target: { coordinates: LatLngExpression; zoom: number } }) {
  const map = useMap();
  
  useEffect(() => {
    map.flyTo(target.coordinates, target.zoom, {
      duration: 1.5,
      easeLinearity: 0.25
    });
  }, [map, target.coordinates, target.zoom]);
  
  return null;
}

export default function MapExplorer() {
  const [activeLocation, setActiveLocation] = useState<string | null>(null);
  const [mapTarget, setMapTarget] = useState<{ coordinates: LatLngExpression; zoom: number }>(worldView);
  const mapRef = useRef<LeafletMap>(null);

  const handleLocationClick = (location: Location) => {
    setActiveLocation(location.id);
    setMapTarget({
      coordinates: location.coordinates,
      zoom: location.zoom
    });
  };

  const handleReset = () => {
    setActiveLocation(null);
    setMapTarget(worldView);
  };

  const geoJSONStyle = {
    color: 'hsl(var(--primary))',
    weight: 2,
    opacity: 0.6,
    fillColor: 'hsl(var(--primary))',
    fillOpacity: 0.1
  };

  const geoJSONHoverStyle = {
    color: 'hsl(var(--primary))',
    weight: 4,
    opacity: 0.9,
    fillColor: 'hsl(var(--primary))',
    fillOpacity: 0.25
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-background">
      <MapContainer
        center={worldView.coordinates}
        zoom={worldView.zoom}
        className="w-full h-full z-0"
        zoomControl={true}
        ref={mapRef}
      >
        <MapController target={mapTarget} />
        
        <TileLayer
          attribution='&copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          maxZoom={18}
        />

        <GeoJSON
          data={saudiArabiaGeoJSON as any}
          style={geoJSONStyle}
          eventHandlers={{
            mouseover: (e) => {
              e.target.setStyle(geoJSONHoverStyle);
            },
            mouseout: (e) => {
              e.target.setStyle(geoJSONStyle);
            },
            click: () => {
              handleLocationClick(locations[0]);
            }
          }}
        />

        {locations.map((location) => (
          <Marker
            key={location.id}
            position={location.coordinates}
            icon={customIcons[location.type]}
            eventHandlers={{
              click: () => handleLocationClick(location)
            }}
          >
            <Popup className="leaflet-popup-custom" closeButton={true}>
              <div className="text-center p-4 min-w-[240px]" dir="rtl" data-testid={`popup-${location.id}`}>
                <h3 className="text-xl font-bold text-foreground mb-2" data-testid={`text-name-ar-${location.id}`}>
                  {location.nameAr}
                </h3>
                <p className="text-sm text-muted-foreground mb-3" dir="ltr" data-testid={`text-name-en-${location.id}`}>
                  {location.nameEn}
                </p>
                {location.descriptionAr && (
                  <div className="space-y-2 pt-2 border-t border-border">
                    <p className="text-base text-foreground leading-relaxed" data-testid={`text-description-ar-${location.id}`}>
                      {location.descriptionAr}
                    </p>
                    <p className="text-xs text-muted-foreground" dir="ltr" data-testid={`text-description-en-${location.id}`}>
                      {location.descriptionEn}
                    </p>
                  </div>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <div className="absolute top-4 left-4 z-[1000]">
        <Button
          onClick={handleReset}
          size="default"
          variant="secondary"
          className="backdrop-blur-md bg-background/90 border-2 border-border shadow-xl hover-elevate active-elevate-2 transition-all duration-200"
          data-testid="button-reset"
          aria-label="عرض العالم - Reset to World View"
        >
          <RotateCcw className="w-5 h-5 ml-2" />
          <span className="font-bold text-base">عرض العالم</span>
        </Button>
      </div>

      <Card className="absolute top-4 right-4 z-[1000] p-4 backdrop-blur-md bg-background/95 border-2 border-border shadow-2xl max-md:bottom-4 max-md:top-auto max-md:left-4 max-md:w-auto">
        <div className="flex flex-col gap-3 min-w-[240px] max-md:flex-row max-md:min-w-0">
          <h2 className="text-base font-bold text-foreground text-right mb-1 max-md:hidden" dir="rtl">
            الوجهات السريعة
          </h2>
          
          <Button
            onClick={() => handleLocationClick(locations[0])}
            variant={activeLocation === 'saudi-arabia' ? 'default' : 'outline'}
            className="w-full justify-end hover-elevate active-elevate-2 transition-all duration-200 max-md:flex-1"
            data-testid="button-jump-saudi-arabia"
            aria-label="المملكة العربية السعودية - Kingdom of Saudi Arabia"
          >
            <Globe className="w-5 h-5 ml-2 max-md:ml-0" />
            <span className="font-semibold max-md:hidden">المملكة العربية السعودية</span>
          </Button>

          <Button
            onClick={() => handleLocationClick(locations[1])}
            variant={activeLocation === 'al-jubail' ? 'default' : 'outline'}
            className="w-full justify-end hover-elevate active-elevate-2 transition-all duration-200 max-md:flex-1"
            data-testid="button-jump-al-jubail"
            aria-label="الجبيل - Al Jubail"
          >
            <Building2 className="w-5 h-5 ml-2 max-md:ml-0" />
            <span className="font-semibold max-md:hidden">الجبيل</span>
          </Button>

          <Button
            onClick={() => handleLocationClick(locations[2])}
            variant={activeLocation === 'al-tawiya-tower' ? 'default' : 'outline'}
            className="w-full justify-end hover-elevate active-elevate-2 transition-all duration-200 max-md:flex-1"
            data-testid="button-jump-al-tawiya-tower"
            aria-label="برج الطوية - Al-Tawiya Tower"
          >
            <Landmark className="w-5 h-5 ml-2 max-md:ml-0" />
            <span className="font-semibold max-md:hidden">برج الطوية</span>
          </Button>
        </div>
      </Card>

      <style>{`
        .leaflet-popup-content-wrapper {
          background: hsl(var(--card));
          border: 2px solid hsl(var(--card-border));
          border-radius: 1rem;
          box-shadow: var(--shadow-2xl);
          padding: 0;
        }

        .leaflet-popup-content {
          margin: 0;
          font-family: 'Cairo', 'Traditional Arabic', sans-serif;
        }

        .leaflet-popup-tip {
          background: hsl(var(--card));
          border: 2px solid hsl(var(--card-border));
        }

        .leaflet-popup-close-button {
          color: hsl(var(--muted-foreground)) !important;
          font-size: 24px !important;
          padding: 8px 12px !important;
          transition: all 0.15s ease-in-out;
        }

        .leaflet-popup-close-button:hover {
          color: hsl(var(--foreground)) !important;
          transform: scale(1.1);
        }

        .leaflet-container {
          font-family: 'Cairo', 'Traditional Arabic', sans-serif;
        }

        .custom-marker-icon {
          transition: all 0.15s ease-in-out;
          filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.3));
        }

        .custom-marker-icon:hover {
          transform: scale(1.15);
          cursor: pointer;
          filter: drop-shadow(0 8px 12px rgba(0, 0, 0, 0.4));
        }

        @keyframes marker-drop {
          0% {
            transform: translateY(-100px);
            opacity: 0;
          }
          60% {
            transform: translateY(10px);
            opacity: 1;
          }
          80% {
            transform: translateY(-5px);
          }
          100% {
            transform: translateY(0);
          }
        }

        .custom-marker-icon {
          animation: marker-drop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes popup-fade {
          0% {
            opacity: 0;
            transform: scale(0.9) translateY(10px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .leaflet-popup {
          animation: popup-fade 0.3s ease-out;
        }

        .leaflet-control-zoom {
          border: 2px solid hsl(var(--border)) !important;
          border-radius: 0.5rem !important;
          overflow: hidden;
          box-shadow: var(--shadow-lg);
        }

        .leaflet-control-zoom a {
          background: hsl(var(--background)) !important;
          color: hsl(var(--foreground)) !important;
          border-bottom: 1px solid hsl(var(--border)) !important;
          font-size: 20px !important;
          transition: all 0.15s ease-in-out;
        }

        .leaflet-control-zoom a:hover {
          background: hsl(var(--accent)) !important;
        }

        .leaflet-control-zoom a:last-child {
          border-bottom: none !important;
        }

        @media (max-width: 768px) {
          .leaflet-control-zoom {
            margin-bottom: 80px !important;
          }

          .leaflet-popup-content-wrapper {
            max-width: 90vw !important;
          }
        }

        @media (prefers-color-scheme: dark) {
          .leaflet-layer,
          .leaflet-control-zoom-in,
          .leaflet-control-zoom-out,
          .leaflet-control-attribution {
            filter: brightness(0.9) contrast(1.1);
          }
        }
      `}</style>
    </div>
  );
}
