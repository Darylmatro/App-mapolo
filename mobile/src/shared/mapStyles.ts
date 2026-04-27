export const MAP_STYLE_WARM = [
  { elementType: 'geometry', stylers: [{ color: '#F5F0E8' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#6B6459' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#F5F1EA' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#C9DFF0' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#7A9BC4' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#FFFFFF' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#E8E0D5' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#F0E8DC' }] },
  { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#EDE8DF' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#D8ECD8' }] },
  { featureType: 'transit', elementType: 'geometry', stylers: [{ color: '#E8E0D5' }] },
  { featureType: 'administrative', elementType: 'geometry.stroke', stylers: [{ color: '#D9D0C4' }] },
];

export const MAP_STYLE_DARK = [
  { elementType: 'geometry', stylers: [{ color: '#1A1E26' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#8A9098' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#1A1E26' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0F1A28' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#4A6A8A' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#2A2E38' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#1A1E26' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#333844' }] },
  { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#1E2230' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#1A2A1A' }] },
  { featureType: 'transit', elementType: 'geometry', stylers: [{ color: '#252830' }] },
];

export const MAP_STYLE_MONO = [
  { elementType: 'geometry', stylers: [{ saturation: -100 }, { lightness: 20 }] },
  { elementType: 'labels.text.fill', stylers: [{ saturation: -100 }, { lightness: -30 }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ saturation: -100 }, { lightness: 60 }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ saturation: -100 }, { lightness: 40 }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ saturation: -100 }, { lightness: 30 }] },
];
