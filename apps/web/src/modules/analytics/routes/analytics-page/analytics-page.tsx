import { ArrowClockwiseIcon, ArrowLeftIcon } from '@phosphor-icons/react';

import { Button } from '~/ui-kit/button';
import { Spinner } from '~/ui-kit/spinner';

import { EventTimeline } from './event-timeline/event-timeline';
import { useAnalyticsPage } from './logic/use-analytics-page';
import { StatsSummary } from './stats-summary/stats-summary';
import { UserList } from './user-list/user-list';

export const AnalyticsPage = () => {
  const analytics = useAnalyticsPage();

  return (
    <section
      aria-labelledby="analytics-title"
      className="flex animate-fade flex-col gap-6 px-4 pt-8 pb-16 sm:px-8 sm:pt-10"
    >
      <div className="flex flex-col gap-3 border-b border-border pb-4">
        <Button variant="ghost" size="sm" onClick={analytics.onBack} className="-ml-2 w-fit gap-2">
          <ArrowLeftIcon aria-hidden />
          Back to search
        </Button>
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 id="analytics-title" className="font-heading text-2xl font-bold tracking-tight">
              Analytics
            </h1>
            <p className="text-sm text-muted-foreground">What people do in the app</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Refresh analytics"
            onClick={analytics.onRefresh}
          >
            <ArrowClockwiseIcon aria-hidden />
          </Button>
        </div>
      </div>

      {analytics.status === 'loading' && (
        <Spinner aria-label="Loading analytics" className="mx-auto my-24 size-6" />
      )}
      {analytics.status === 'error' && (
        <p role="alert" className="py-24 text-center text-sm text-destructive">
          Couldn’t load analytics. Make sure the API is running, then refresh.
        </p>
      )}
      {analytics.status === 'empty' && (
        <p className="py-24 text-center text-sm text-muted-foreground">
          No events yet. Use the app a little and refresh.
        </p>
      )}

      {analytics.status === 'ready' && (
        <>
          <StatsSummary stats={analytics.stats} />
          <div className="grid gap-8 border-t border-border pt-6 md:grid-cols-[15rem_1fr]">
            <UserList
              signedInUsers={analytics.signedInUsers}
              anonymousUsers={analytics.anonymousUsers}
              onSelectUser={analytics.onSelectUser}
            />
            <EventTimeline
              selectedUser={analytics.selectedUser}
              categoryOptions={analytics.categoryOptions}
              categoryValue={analytics.categoryValue}
              onCategoryChange={analytics.onCategoryChange}
              sessions={analytics.sessions}
              isEventsLoading={analytics.isEventsLoading}
              isEventsFailed={analytics.isEventsFailed}
            />
          </div>
        </>
      )}
    </section>
  );
};
