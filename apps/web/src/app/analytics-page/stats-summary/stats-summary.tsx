import type { AnalyticsPageModel } from '../analytics-page-model';

type StatsSummaryProps = {
  stats: AnalyticsPageModel['stats'];
};

const STAT_CLASS = 'flex flex-col gap-1 rounded-xl border border-white/[0.07] bg-surface px-4 py-3';

export const StatsSummary = ({ stats }: StatsSummaryProps) => (
  <dl className="grid grid-cols-3 gap-3">
    <div className={STAT_CLASS}>
      <dt className="text-xs text-muted-foreground">Users</dt>
      <dd className="font-heading text-2xl font-bold tabular-nums">{stats.users}</dd>
    </div>
    <div className={STAT_CLASS}>
      <dt className="text-xs text-muted-foreground">Events</dt>
      <dd className="font-heading text-2xl font-bold tabular-nums">{stats.events}</dd>
    </div>
    <div className={STAT_CLASS}>
      <dt className="text-xs text-muted-foreground">Guests</dt>
      <dd className="font-heading text-2xl font-bold tabular-nums">{stats.anonymous}</dd>
    </div>
  </dl>
);
