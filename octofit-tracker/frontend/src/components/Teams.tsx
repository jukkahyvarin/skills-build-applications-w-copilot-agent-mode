import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
export default function Teams() {
  return (
    <CapabilityCard
      title="Teams"
      description="Manage teams and members."
      loadData={() => getJson<unknown>('/api/teams')}
      dataKey="teams"
      emptyMessage="No teams yet."
      renderItem={(team) => (
        <>
          <strong>{String(team.name ?? 'Team')}</strong>
          {Array.isArray(team.members) && team.members.length > 0
            ? ` — ${team.members.map((member) => String(member)).join(', ')}`
            : ''}
        </>
      )}
    />
  );
}
