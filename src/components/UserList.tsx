import type { User } from '../types'
import UserItem from './UserItem';


interface UserListProps {
  users: User[];
  totalCount: number;
}

export const UserList = ({ users, totalCount }: UserListProps) => (
  <div className="max-w-2xl mx-auto">
    {users.length === 0 ? (
      <p className="text-zinc-600 text-sm py-8 text-center tracking-widest uppercase">
        — no results —
      </p>
    ) : (
      <ul className="divide-y divide-zinc-800/60">
        {users.map((user, i) => (
          <UserItem key={user.id} user={user} index={i} />
        ))}
      </ul>
    )}

    <p className="text-xs text-zinc-700 mt-10 text-center tracking-widest">
      {totalCount} total records
    </p>
  </div>
);