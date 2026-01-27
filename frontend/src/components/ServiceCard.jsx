export default function ServiceCard({ name, status, onStart, onStop, loading }) {
  const normalizedStatus = status?.toLowerCase();
  const isRunning = normalizedStatus === "active";
  const displayStatus =
    normalizedStatus === "unknown" ? "inactive" : normalizedStatus;

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <h3 style={styles.title}>{name}</h3>
        <span
          style={{
            ...styles.badge,
            background: isRunning ? "#1f6f43" : "#5a2e2e"
          }}
        >
          {displayStatus?.toUpperCase() || "UNKNOWN"}
        </span>
      </div>

      <div style={styles.actions}>
        <button
          onClick={onStart}
          disabled={loading || isRunning}
          style={{
            ...styles.button,
            opacity: isRunning ? 0.5 : 1
          }}
        >
          {loading && !isRunning ? "Starting…" : "Start"}
        </button>

        <button
          onClick={onStop}
          disabled={loading || !isRunning}
          style={{
            ...styles.button,
            background: "#2b2b2b",
            opacity: !isRunning ? 0.5 : 1
          }}
        >
          {loading && isRunning ? "Stopping…" : "Stop"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    width: "340px",          // ⬅️ bigger card
    minHeight: "220px",      // ⬅️ more vertical presence
    padding: "28px",
    borderRadius: "16px",
    background: "radial-gradient(circle at top, #242424, #161616)",
    border: "1px solid #333",
    boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "28px"
  },

  title: {
    fontSize: "20px",        // ⬅️ bigger title
    fontWeight: "600"
  },

  badge: {
    padding: "6px 14px",     // ⬅️ larger badge
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600"
  },

  actions: {
    display: "flex",
    gap: "16px"
  },

  button: {
    flex: 1,
    padding: "14px",         // ⬅️ bigger buttons
    borderRadius: "10px",
    border: "none",
    background: "#3a3a3a",
    color: "#fff",
    fontSize: "15px",
    cursor: "pointer"
  }
};
