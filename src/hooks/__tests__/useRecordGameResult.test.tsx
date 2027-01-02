import { beforeEach, describe, expect, it } from "vitest";
import { render, renderHook, screen } from "@testing-library/react";
import { UserStatsIndicator } from "../../components/UserStatsIndicator";
import { getLocalStats } from "../../lib/localStats";
import { createTestGameState } from "../../test/testUtils";
import { useRecordGameResult } from "../useRecordGameResult";

const finishedGame = createTestGameState({
  isGameOver: true,
  winnerIndex: 0,
  scores: [12, 104, 60, 84],
});
const [human, ...others] = finishedGame.players;
finishedGame.players = [
  { ...human, isAI: false },
  ...others.map((p) => ({ ...p, isAI: true })),
];

const record = (playerId: string | null, showGameEnd = true) =>
  renderHook(() =>
    useRecordGameResult({
      gameState: finishedGame,
      currentPlayerId: playerId,
      showGameEnd,
    })
  );

describe("game stats", () => {
  beforeEach(() => window.localStorage.clear());

  it("saves a finished game once and shows it", () => {
    const { rerender } = record(human.id);
    rerender();

    expect(getLocalStats()).toEqual({
      gamesPlayed: 1,
      gamesWon: 1,
      totalPointsTaken: 12,
      moonsShot: 0,
    });

    render(<UserStatsIndicator />);
    expect(screen.getByText("1 games")).toBeInTheDocument();
    expect(screen.getByText("1 wins (100%)")).toBeInTheDocument();
  });

  it("ignores AI players, spectators and unfinished screens", () => {
    record(others[0].id);
    record("spectator");
    record(human.id, false);

    expect(getLocalStats()).toBeNull();
  });

  it("shows nothing before the first game", () => {
    const { container } = render(<UserStatsIndicator />);
    expect(container).toBeEmptyDOMElement();
  });
});
