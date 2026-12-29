/**
 * Correction from D6T8L09_GetTemp in https://github.com/kittipat1413/Omron_D6T,
 * fitted with linear regression on real thermometer readings.
 * The sensor's own temperature stands in for the temperature of the room.
 */
export function bodyTemperature(face: number, room: number): number {
  return face + 8.50444606 - 0.021150108 * room * 10
}

/** Real pairs from test_data.txt: thermometer, sensor, room. */
export const readings = [
  { real: 36.0, face: 32.0, room: 21.6 },
  { real: 36.1, face: 32.5, room: 22.7 },
  { real: 36.2, face: 32.4, room: 23.3 },
  { real: 36.8, face: 33.4, room: 24.8 },
  { real: 36.5, face: 33.0, room: 25.0 },
  { real: 36.3, face: 33.9, room: 27.8 },
  { real: 36.4, face: 33.7, room: 28.2 },
  { real: 36.7, face: 34.1, room: 28.1 },
]
