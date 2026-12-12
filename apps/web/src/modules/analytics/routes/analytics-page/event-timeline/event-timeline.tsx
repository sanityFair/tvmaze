import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '~/ui-kit/select';
import { Spinner } from '~/ui-kit/spinner';

import type { AnalyticsPageModel } from '../analytics-page-model';
import { TimelineItem } from './timeline-item/timeline-item';

type EventTimelineProps = Pick<
  AnalyticsPageModel,
  | 'selectedUser'
  | 'categoryOptions'
  | 'categoryValue'
  | 'onCategoryChange'
  | 'sessions'
  | 'isEventsLoading'
  | 'isEventsFailed'
>;

export const EventTimeline = ({
  selectedUser,
  categoryOptions,
  categoryValue,
  onCategoryChange,
  sessions,
  isEventsLoading,
  isEventsFailed,
}: EventTimelineProps) => (
  <section aria-labelledby="analytics-timeline-title" className="flex min-w-0 flex-col gap-4">
    <div className="flex flex-col gap-1">
      <h2 id="analytics-timeline-title" className="truncate font-heading text-lg font-bold">
        {selectedUser?.title}
      </h2>
      <p className="text-xs text-muted-foreground">{selectedUser?.subtitle}</p>
    </div>

    <Select items={categoryOptions} value={categoryValue} onValueChange={onCategoryChange}>
      <SelectTrigger aria-label="Event type" className="h-9 w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {categoryOptions.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>

    {isEventsLoading && sessions.length === 0 && (
      <Spinner aria-label="Loading events" className="mx-auto my-10 size-6 text-muted-foreground" />
    )}
    {isEventsFailed && (
      <p role="alert" className="text-sm text-destructive">
        Couldn’t load events. Refresh to try again.
      </p>
    )}
    {!isEventsLoading && !isEventsFailed && sessions.length === 0 && (
      <p className="text-sm text-muted-foreground">No events of this type.</p>
    )}

    {sessions.map((session) => (
      <section key={session.id} aria-label={session.label} className="flex flex-col gap-3">
        <h3 className="border-b border-white/10 pb-2 text-xs tracking-wider text-muted-foreground uppercase">
          {session.label}
        </h3>
        <ol className="flex flex-col">
          {session.items.map((item) => (
            <TimelineItem key={item.id} item={item} />
          ))}
        </ol>
      </section>
    ))}
  </section>
);
