import { useState, useEffect, useReducer } from "react";

/**
 * - Locate components in the tree
 * - Inspect props and state values
 * - Track useState/useReducer hooks and updates
 * - Identify a stale closure problem
 */

const DisplayBox = function DisplayBox({ label, value }) {
  console.log(`🔍 DisplayBox "${label}" rendered`);
  return (
    <div
      style={{
        border: "1px solid #999",
        borderRadius: "6px",
        padding: "4px 8px",
        margin: "4px",
      }}
    >
      <strong>{label}:</strong> {value}
    </div>
  );
};

// A counter using useReducer
function ReducerCounter() {
  const [state, dispatch] = useReducer(
    (s, action) => {
      switch (action.type) {
        case "increment":
          return { count: s.count + 1 };
        case "decrement":
          return { count: s.count - 1 };
        default:
          return s;
      }
    },
    { count: 0 }
  );

  return (
    <div
      style={{
        border: "2px solid #bbb",
        padding: "10px",
        borderRadius: "8px",
        margin: "8px 0",
      }}
    >
      <h4>ReducerCounter</h4>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>➕</button>
      <button onClick={() => dispatch({ type: "decrement" })}>➖</button>
      <DisplayBox label="Reducer Count" value={state.count} />
    </div>
  );
}

// Component with a stale closure example
function StaleClosureExample() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      console.log("Interval firing, count:", count);
      setCount(count + 1); // stale closure!
    }, 2000);

    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        border: "2px dashed #888",
        padding: "10px",
        borderRadius: "8px",
        marginTop: "8px",
      }}
    >
      <h4>StaleClosureExample</h4>
      <p>Count (stale closure demo): {count}</p>
      <DisplayBox label="Stale Counter" value={count} />
    </div>
  );
}

// Parent
function Dashboard() {
  const [username, setUsername] = useState("Alpha");
  const [score, setScore] = useState(42);

  useEffect(() => {
    const timer = setTimeout(() => setScore((prev) => prev + 10), 3000);
    return () => clearTimeout(timer);
  }, [username]);

  return (
    <div
      style={{
        border: "3px solid #444",
        borderRadius: "12px",
        padding: "16px",
        margin: "1rem",
        background: "#f7f7f7",
      }}
    >
      <h3>🧭 Dashboard</h3>
      <DisplayBox label="Username" value={username} />
      <DisplayBox label="Score" value={score} />
      <ReducerCounter />
      <StaleClosureExample />
      <button
        onClick={() => setUsername("Chad" + Math.floor(Math.random() * 100))}
      >
        Change Username
      </button>
    </div>
  );
}

export default function DevToolsDeepDive() {
  const [show, setShow] = useState(true);

  return (
    <div style={{ padding: "1rem" }}>
      <h2>⚙️ React DevTools Demo</h2>
      <button onClick={() => setShow((s) => !s)}>
        {show ? "Unmount Dashboard" : "Mount Dashboard"}
      </button>
      {show && <Dashboard />}
    </div>
  );
}
