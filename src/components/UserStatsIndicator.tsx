import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getLocalStats } from "../lib/localStats";

/**
 * A tiny, unintrusive stats display.
 * Only shows after user has played at least one game.
 */
export function UserStatsIndicator() {
  const [stats, setStats] = useState(getLocalStats);

  // Pick up games finished in another tab
  useEffect(() => {
    const update = () => setStats(getLocalStats());
    window.addEventListener("storage", update);
    return () => window.removeEventListener("storage", update);
  }, []);

  if (!stats || stats.gamesPlayed === 0) {
    return null;
  }

  const winRate =
    stats.gamesPlayed > 0
      ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100)
      : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center"
    >
      <div className="text-xs text-white/40 space-x-3">
        <span>{stats.gamesPlayed} games</span>
        <span>•</span>
        <span>
          {stats.gamesWon} wins ({winRate}%)
        </span>
        {stats.moonsShot > 0 && (
          <>
            <span>•</span>
            <span>🌙 {stats.moonsShot}</span>
          </>
        )}
      </div>
    </motion.div>
  );
}
