import type { User } from '../types'

interface UserItemProps {
  user: User;
  index: number;
}

const UserItem = ({ user, index }: UserItemProps) => (
  <li className="group flex items-start gap-4 py-4 hover:bg-zinc-900/50 
                 px-3 -mx-3 transition-colors duration-150 cursor-default">
    <span className="text-xs text-zinc-700 group-hover:text-amber-400 
                     transition-colors w-5 pt-0.5 shrink-0 tabular-nums">
      {String(index + 1).padStart(2, '0')}
    </span>

    <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 
                    flex items-center justify-center shrink-0 
                    group-hover:border-amber-400/50 transition-colors">
      <span className="text-xs text-zinc-400 group-hover:text-amber-400 transition-colors font-semibold">
        {user.name.charAt(0)}
      </span>
    </div>

    <div className="min-w-0">
      <p className="text-sm font-semibold text-zinc-200 group-hover:text-white 
                    transition-colors truncate">
        {user.name}
      </p>
      <p className="text-xs text-zinc-500 group-hover:text-zinc-400 
                    transition-colors truncate mt-0.5">
        {user.email}
      </p>
    </div>

    <span className="ml-auto text-zinc-700 group-hover:text-amber-400 
                     transition-all duration-150 group-hover:translate-x-0.5 
                     text-sm self-center">
      →
    </span>
  </li>
);

export default UserItem