import type { ClickTarget } from '@tvmaze/contracts';

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '~/ui-kit/pagination';

import { type ResultsPaginationProps, useResultsPagination } from './logic/use-results-pagination';

export const ResultsPagination = (props: ResultsPaginationProps) => {
  const pagination = useResultsPagination(props);

  return (
    <Pagination aria-label="Results pages" className="pt-2">
      <PaginationContent className="gap-1">
        <PaginationItem>
          <PaginationPrevious
            text="Previous"
            aria-label="Previous page"
            data-track={'pagination-previous' satisfies ClickTarget}
            disabled={!pagination.canGoPrevious}
            onClick={pagination.goToPrevious}
          />
        </PaginationItem>
        {pagination.items.map((item) =>
          item.type === 'ellipsis' ? (
            <PaginationItem key={item.key}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={item.page}>
              <PaginationLink
                isActive={item.isActive}
                disabled={pagination.isBusy}
                aria-label={`Page ${item.page}`}
                data-track={'pagination-page' satisfies ClickTarget}
                data-track-value={item.page}
                onClick={() => pagination.goToPage(item.page)}
                className="tabular-nums"
              >
                {item.page}
              </PaginationLink>
            </PaginationItem>
          ),
        )}
        <PaginationItem>
          <PaginationNext
            text="Next"
            aria-label="Next page"
            data-track={'pagination-next' satisfies ClickTarget}
            disabled={!pagination.canGoNext}
            onClick={pagination.goToNext}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};
