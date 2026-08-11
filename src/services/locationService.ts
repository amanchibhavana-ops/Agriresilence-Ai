import { LOCATIONS } from '../data/mockData';

export interface LocationResult {
  locationName: string;
  coords?: { latitude: number; longitude: number };
  error?: string;
}

export const locationService = {
  getAvailableLocations(): string[] {
    return LOCATIONS;
  },

  async getCurrentLocation(): Promise<LocationResult> {
    if (!navigator.geolocation) {
      return {
        locationName: LOCATIONS[0],
        error: 'Geolocation is not supported by your browser. Please enter location manually.',
      };
    }

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude.toFixed(2);
          const lng = position.coords.longitude.toFixed(2);
          resolve({
            locationName: `Field Location (${lat}°N, ${lng}°E)`,
            coords: {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            },
          });
        },
        (error) => {
          let errorMsg = 'Location permission was not granted. Please enter your location manually.';
          if (error.code === error.TIMEOUT) {
            errorMsg = 'Location request timed out. Please enter your location manually.';
          }
          resolve({
            locationName: LOCATIONS[0], // fallback default
            error: errorMsg,
          });
        },
        { timeout: 8000 }
      );
    });
  },
};
