import { Link } from "@tanstack/react-router";
import type { Filters, State } from "@/lib/types";
import { Avatar } from "./shared";
import { Button } from "./ui/button";

// The three most frequent partners and opponents in the selected period.
export function Rivals({
  state,
  filters,
  playerId,
}: {
  state: State;
  filters: Filters;
  playerId: string;
}) {
  const groups = [
    ...(filters.kind === "doubles"
      ? [{ label: "자주 함께한 파트너", people: state.stats.partners }]
      : []),
    { label: "자주 만난 상대", people: state.stats.opponents },
  ];
  return (
    <section className="panel min-w-0">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold">
          {filters.kind === "doubles" ? "파트너와 라이벌" : "라이벌"}
        </h2>
        <Button asChild variant="ghost" className="h-11">
          <Link
            to="/players/$playerId"
            params={{ playerId }}
            search={{ ...filters, player: playerId }}
          >
            모두 보기
          </Link>
        </Button>
      </div>
      {groups.map((g) => (
        <div key={g.label} className="mt-1">
          <h3 className="text-[13px] text-muted-foreground">{g.label}</h3>
          {g.people.length === 0 ? (
            <p className="muted py-2">이 기간에는 기록이 없어요.</p>
          ) : (
            <ul>
              {g.people.slice(0, 3).map((pair) => {
                const p = state.profiles.find((p) => p.id === pair.playerId);
                return (
                  <li
                    key={pair.playerId}
                    className="flex min-h-11 items-center gap-2 border-t py-1.5 text-sm"
                  >
                    <Avatar profile={p} size="small" />
                    <span className="min-w-0 flex-1 truncate font-medium">
                      {p?.nickname}
                    </span>
                    <span className="shrink-0 text-muted-foreground">
                      {pair.wins}승 {pair.losses}패 · {pair.winRate.toFixed(0)}%
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      ))}
    </section>
  );
}
