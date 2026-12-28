import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
export default function Leaderboard() {
  return (
    <CapabilityCard
      title="Leaderboard"
      description="Compare team point totals."
      loadData={() => getJson<unknown>('/api/leaderboard')}
      dataKey="leaderboard"
      emptyMessage="No leaderboard entries yet."
      renderItem={(entry) =>
        `${String(entry.rank ?? '')}. ${String(entry.teamName ?? 'Team')} — ${String(entry.totalPoints ?? 0)} points`
      }
    />
  );
}
