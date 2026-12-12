import { Link } from 'react-router';

import { Button } from '~/ui-kit/button';
export const TicketProblem = ({ message, onRetry }: { message: string; onRetry: () => void }) => (
  <div className="grid justify-items-start gap-4 rounded-xl border border-border p-5">
    <p role="alert">{message}</p>
    <div className="flex items-center gap-4">
      <Button onClick={onRetry}>Try again</Button>
      <Link to="/" className="text-sm underline">
        Back to search
      </Link>
    </div>
  </div>
);
