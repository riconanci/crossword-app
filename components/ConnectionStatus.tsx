// components/ConnectionStatus.tsx
"use client";

import type { ConnectionState } from "@/hooks/useGameSocket";
import styles from "./ConnectionStatus.module.css";

interface Props {
  state: ConnectionState;
}

const LABELS: Record<ConnectionState, string> = {
  connecting: "…",
  connected: "Live",
  disconnected: "Offline",
  error: "Error",
  demo: "Demo",
};

export function ConnectionStatus({ state }: Props) {
  return (
    <div className={`${styles.badge} ${styles[state]}`} role="status">
      <span className={styles.dot} />
      <span className={styles.label}>{LABELS[state]}</span>
    </div>
  );
}
