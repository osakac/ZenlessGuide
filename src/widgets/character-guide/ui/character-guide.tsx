import type { Character } from "@/entities/character";
import { getTeamKey, TeamCard, type Team } from "@/entities/team";
import { getStatLabel } from "@/shared/config";
import { EmptyState } from "@/shared/ui/empty-state";

import { GuideSection } from "./guide-section";

type CharacterGuideProps = {
  character: Character;
  /** Составы, в которых участвует агент: приходят из общего списка команд. */
  teams?: Team[];
};

/**
 * Каждый блок появляется, только если данные для него заполнены:
 * гайды наполняются постепенно, и полупустая страница не должна
 * показывать заголовки без содержимого. Исключение — «Команды»: они не поле
 * гайда, а выборка из общего списка составов, и «составов нет» — тоже ответ.
 */
export function CharacterGuide({ character, teams = [] }: CharacterGuideProps) {
  const { stats, buildGuide } = character;
  const hasStats = Boolean(stats && Object.keys(stats).length);
  const hasStatPriority = Boolean(
    buildGuide?.mainStats?.length || buildGuide?.subStats?.length,
  );

  const hasGuide =
    hasStats ||
    hasStatPriority ||
    Boolean(
      buildGuide?.engines?.length ||
        buildGuide?.discs?.length ||
        buildGuide?.skillPriority?.length ||
        buildGuide?.tips?.length,
    );

  const teamsSection = (
    <GuideSection title="Команды">
      {teams.length ? (
        <ul className="grid gap-4 sm:grid-cols-2">
          {teams.map((team) => (
            <li key={getTeamKey(team)}>
              <TeamCard team={team} currentCharacterId={character.id} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">
          Возможных команд на данный момент нет.
        </p>
      )}
    </GuideSection>
  );

  return (
    <div className="flex flex-col gap-4">
      {/* Без гайда все секции ниже скрыты сами, остаются только «Команды». */}
      {hasGuide ? null : (
        <EmptyState className="py-12">
          Гайд по этому агенту ещё не написан.
        </EmptyState>
      )}

      {stats && hasStats ? (
        <GuideSection title="Базовые статы">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
            {Object.entries(stats).map(([key, value]) => (
              <div key={key} className="flex justify-between gap-3 border-b py-1.5">
                <dt className="text-sm text-muted-foreground">
                  {getStatLabel(key)}
                </dt>
                <dd className="text-sm font-medium tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </GuideSection>
      ) : null}

      {buildGuide?.engines?.length ? (
        <GuideSection title="W-Engine">
          <ol className="flex flex-col gap-3">
            {buildGuide.engines.map((engine, index) => (
              <li key={engine.name} className="flex gap-3">
                <span className="text-sm font-semibold text-muted-foreground tabular-nums">
                  {index + 1}.
                </span>
                <div>
                  <p className="font-medium">{engine.name}</p>
                  {engine.note ? (
                    <p className="text-sm text-muted-foreground">{engine.note}</p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </GuideSection>
      ) : null}

      {buildGuide?.discs?.length ? (
        <GuideSection title="Драйв-диски">
          <ul className="flex flex-col gap-3">
            {buildGuide.discs.map((disc) => (
              <li key={`${disc.setName}-${disc.pieces}`} className="flex gap-3">
                <span className="inline-flex h-6 shrink-0 items-center rounded-md border bg-muted px-2 text-xs font-semibold">
                  {disc.pieces} шт.
                </span>
                <div>
                  <p className="font-medium">{disc.setName}</p>
                  {disc.note ? (
                    <p className="text-sm text-muted-foreground">{disc.note}</p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </GuideSection>
      ) : null}

      {buildGuide && hasStatPriority ? (
        <GuideSection title="Приоритет статов">
          {buildGuide.mainStats?.length ? (
            <dl className="grid grid-cols-3 gap-2 sm:gap-3">
              {buildGuide.mainStats.map((entry) => (
                <div
                  key={entry.slot}
                  className="relative min-w-0 overflow-hidden rounded-lg border bg-linear-to-b from-primary/10 to-muted/30 px-2 py-4 text-center shadow-sm before:absolute before:inset-x-5 before:top-0 before:h-px before:bg-primary/70 sm:px-4 sm:py-5"
                >
                  <dt className="text-xs font-semibold tracking-[0.12em] text-primary uppercase">
                    {entry.slot}
                  </dt>
                  <dd className="mt-2 text-xs leading-5 font-semibold text-balance sm:text-base">
                    {entry.stat}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          {buildGuide.subStats?.length ? (
            <div className="mt-3 flex flex-col gap-2 rounded-lg border bg-muted/30 px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-2">
              <span className="shrink-0 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Доп. статы
              </span>
              <ol className="flex flex-wrap gap-2">
                {buildGuide.subStats.map((stat, index) => (
                  <li key={stat} className="flex items-center gap-2">
                    {index > 0 ? (
                      <span aria-hidden="true" className="text-muted-foreground">
                        &gt;
                      </span>
                    ) : null}
                    <span className="rounded-md border bg-background/60 px-2 py-1 text-xs font-medium">
                      {stat}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </GuideSection>
      ) : null}

      {buildGuide?.skillPriority?.length ? (
        <GuideSection title="Приоритет прокачки навыков">
          <ol className="flex flex-wrap items-center gap-2">
            {buildGuide.skillPriority.map((skill, index) => (
              <li key={skill} className="flex items-center gap-2">
                {index > 0 ? (
                  <span className="text-muted-foreground">→</span>
                ) : null}
                <span className="rounded-md border bg-muted px-2 py-1 text-sm">
                  {skill}
                </span>
              </li>
            ))}
          </ol>
        </GuideSection>
      ) : null}

      {teamsSection}

      {buildGuide?.tips?.length ? (
        <GuideSection title="Советы по игре">
          <ul className="flex list-disc flex-col gap-2 pl-5">
            {buildGuide.tips.map((tip) => (
              <li key={tip} className="text-sm">
                {tip}
              </li>
            ))}
          </ul>
        </GuideSection>
      ) : null}
    </div>
  );
}
