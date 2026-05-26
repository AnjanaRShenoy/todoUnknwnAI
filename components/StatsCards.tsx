import { CheckIcon, ClipboardIcon, ClockIcon, UsersIcon } from "./icons";

interface StatsCardsProps {
  total: number;
  completed: number;
  pending: number;
  completedPct: number;
  pendingPct: number;
  users: number;
}

const cards = [
  {
    key: "total",
    label: "Total Tasks",
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-500/10",
    Icon: ClipboardIcon,
  },
  {
    key: "completed",
    label: "Completed",
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
    Icon: CheckIcon,
  },
  {
    key: "pending",
    label: "Pending",
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-500/10",
    Icon: ClockIcon,
  },
  {
    key: "users",
    label: "Users",
    color: "text-sky-600 dark:text-sky-400",
    bg: "bg-sky-500/10",
    Icon: UsersIcon,
  },
] as const;

export function StatsCards({
  total,
  completed,
  pending,
  completedPct,
  pendingPct,
  users,
}: StatsCardsProps) {
  const values = {
    total: { value: total, sub: null },
    completed: { value: completed, sub: `${completedPct}% completed` },
    pending: { value: pending, sub: `${pendingPct}% pending` },
    users: { value: users, sub: null },
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ key, label, color, bg, Icon }) => {
        const { value, sub } = values[key];
        return (
          <div
            key={key}
            className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900/50 dark:shadow-none"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">{label}</p>
                <p className="mt-1 text-3xl font-bold text-zinc-900 dark:text-white">{value}</p>
                {sub && (
                  <p className="mt-0.5 text-xs text-zinc-400 dark:text-zinc-500">{sub}</p>
                )}
              </div>
              <div className={`rounded-lg p-2.5 ${bg} ${color}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
