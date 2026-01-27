
export default function ServiceCard({ name, status, onStart, onStop }) {
  const isRunning = status === "active";

  return (
    <div style={styles.card}>
      <h3>{name}</h3>

      <p>
        Status:{" "}
        <span style={{ color: isRunning ? "green" : "red" }}>
          {status || "unknown"}
        </span>
      </p>

      <button onClick={onStart} disabled={isRunning}>
        Start
      </button>

      <button onClick={onStop} disabled={!isRunning} style={{ marginLeft: 8 }}>
        Stop
      </button>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: 16,
    borderRadius: 6,
    width: 200
  }
};
