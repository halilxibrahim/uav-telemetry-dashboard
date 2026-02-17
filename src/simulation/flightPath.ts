import type { Waypoint } from '../types/telemetry';
import { haversineDistance, calculateBearing, moveToward } from '../utils/geoUtils';
import { WAYPOINTS } from '../utils/constants';

export interface FlightState {
  lat: number;
  lng: number;
  altitude: number;
  heading: number;
  currentWaypointIndex: number;
  completed: boolean;
}

const STEP_METERS = 5;

export function initFlightState(): FlightState {
  return {
    lat: WAYPOINTS[0].lat,
    lng: WAYPOINTS[0].lng,
    altitude: WAYPOINTS[0].alt,
    heading: 0,
    currentWaypointIndex: 1,
    completed: false,
  };
}

export function advanceFlight(state: FlightState): FlightState {
  if (state.completed) return state;

  const target: Waypoint = WAYPOINTS[state.currentWaypointIndex];
  const dist = haversineDistance(state.lat, state.lng, target.lat, target.lng);
  const heading = calculateBearing(state.lat, state.lng, target.lat, target.lng);

  if (dist < 20) {
    const nextIndex = state.currentWaypointIndex + 1;
    if (nextIndex >= WAYPOINTS.length) {
      return { ...state, completed: true, heading };
    }
    return { ...state, currentWaypointIndex: nextIndex, heading };
  }

  const newPos = moveToward(state.lat, state.lng, target.lat, target.lng, STEP_METERS);
  const altDiff = target.alt - state.altitude;
  const altStep = Math.sign(altDiff) * Math.min(Math.abs(altDiff), 2);

  return {
    ...state,
    lat: newPos.lat,
    lng: newPos.lng,
    altitude: state.altitude + altStep,
    heading,
  };
}
