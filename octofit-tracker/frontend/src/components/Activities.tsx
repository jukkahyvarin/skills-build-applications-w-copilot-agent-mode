import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
export default function Activities() {
  return (
    <CapabilityCard
      title="Activities"
      description="Track student activity minutes and points."
      loadData={() => getJson<unknown>('/api/activities')}
      dataKey="activities"
      emptyMessage="No activities yet."
      renderItem={(activity) =>
        `${String(activity.type ?? 'Activity')}: ${String(activity.minutes ?? 0)} minutes, ${String(activity.points ?? 0)} points`
      }
    />
  );
}
