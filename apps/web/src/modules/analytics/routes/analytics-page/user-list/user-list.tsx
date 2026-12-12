import { UserIcon } from '@phosphor-icons/react';

import type { AnalyticsPageModel } from '../analytics-page-model';

type UserItem = AnalyticsPageModel['signedInUsers'][number];

type UserListProps = {
  signedInUsers: UserItem[];
  anonymousUsers: UserItem[];
  onSelectUser: (userId: string) => void;
};

const UserButton = ({ user, onSelect }: { user: UserItem; onSelect: () => void }) => (
  <li>
    <button
      type="button"
      aria-pressed={user.isSelected}
      onClick={onSelect}
      className="flex w-full min-w-0 items-center gap-3 rounded-xl border border-transparent bg-white/[0.04] px-3 py-2.5 text-left outline-none transition-colors hover:bg-white/[0.08] focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-white/20 aria-pressed:bg-white/10"
    >
      <span
        aria-hidden
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-bold"
      >
        {user.isAnonymous ? <UserIcon className="size-4" /> : user.initial}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-sm">{user.label}</span>
        <span className="text-xs text-muted-foreground">{user.eventCountLabel}</span>
      </span>
    </button>
  </li>
);

const UserGroup = ({
  title,
  users,
  onSelectUser,
}: { title: string } & Omit<UserListProps, 'signedInUsers' | 'anonymousUsers'> & {
    users: UserItem[];
  }) =>
  users.length > 0 && (
    <div className="flex flex-col gap-2">
      <h3 className="text-xs tracking-wider text-muted-foreground uppercase">{title}</h3>
      <ul className="flex flex-col gap-2">
        {users.map((user) => (
          <UserButton key={user.id} user={user} onSelect={() => onSelectUser(user.id)} />
        ))}
      </ul>
    </div>
  );

export const UserList = ({ signedInUsers, anonymousUsers, onSelectUser }: UserListProps) => (
  <nav aria-labelledby="analytics-users-title" className="flex min-w-0 flex-col gap-4">
    <h2 id="analytics-users-title" className="font-heading text-lg font-bold">
      Users
    </h2>
    <UserGroup title="Signed in" users={signedInUsers} onSelectUser={onSelectUser} />
    <UserGroup title="Guests" users={anonymousUsers} onSelectUser={onSelectUser} />
  </nav>
);
