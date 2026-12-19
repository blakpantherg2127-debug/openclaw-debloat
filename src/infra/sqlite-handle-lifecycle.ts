/**
 * Idle native connections share one retention window across SQLite owners.
 *
 * Lean fork: one minute instead of upstream's 30. Every owner that waits on this window also keeps
 * its worker thread (and that thread's ~20-90 MB heap) alive until it expires, so a quiet personal
 * Gateway held about 15 threads for half an hour after any activity. Reopening a SQLite handle
 * costs milliseconds; keeping eight idle isolates costs about 450 MB.
 */
export const SQLITE_IDLE_HANDLE_TTL_MS = 60_000;
