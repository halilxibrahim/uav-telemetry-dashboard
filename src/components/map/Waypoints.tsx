import { memo, useMemo } from 'react';
import { CircleMarker, Polyline, Tooltip } from 'react-leaflet';
import { useTelemetryStore } from '../../store/telemetryStore';
import { WAYPOINTS } from '../../utils/constants';
import type { LatLngTuple } from 'leaflet';

export const Waypoints = memo(function Waypoints() {
  const currentWp = useTelemetryStore((s) => s.currentData?.mission.currentWaypoint ?? 0);

  const plannedRoute: LatLngTuple[] = useMemo(
    () => WAYPOINTS.map((w) => [w.lat, w.lng] as LatLngTuple),
    []
  );

  return (
    <>
      <Polyline
        positions={plannedRoute}
        pathOptions={{ color: '#94a3b8', opacity: 0.3, weight: 1, dashArray: '6 4' }}
      />
      {WAYPOINTS.slice(0, -1).map((wp, i) => {
        const isActive = i + 1 === currentWp;
        const isDone = i + 1 < currentWp;
        return (
          <CircleMarker
            key={i}
            center={[wp.lat, wp.lng]}
            radius={isActive ? 7 : 5}
            pathOptions={{
              color: isActive ? '#00e5ff' : isDone ? '#22c55e' : '#64748b',
              fillColor: isActive ? '#00e5ff' : isDone ? '#22c55e' : 'transparent',
              fillOpacity: isActive ? 0.6 : isDone ? 0.3 : 0,
              weight: isActive ? 2 : 1,
            }}
          >
            <Tooltip permanent direction="top" offset={[0, -8]} className="!bg-slate-900 !text-cyan-400 !border-slate-700 !text-[10px] !font-mono !px-1 !py-0 !shadow-none">
              {i === 0 ? 'HOME' : `W${i}`}
            </Tooltip>
          </CircleMarker>
        );
      })}
    </>
  );
});
