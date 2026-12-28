import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
export default function Workouts() {
  return (
    <CapabilityCard
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      loadData={() => getJson<unknown>(`/api/workouts/suggestions/${encodeURIComponent('mona@example.com')}`)}
      dataKey="suggestions"
      emptyMessage="No workout suggestions yet."
      renderItem={(workout) => (
        <>
          <strong>{String(workout.title ?? 'Workout')}</strong>
          {typeof workout.reason === 'string' ? ` — ${workout.reason}` : ''}
        </>
      )}
    />
  );
}
