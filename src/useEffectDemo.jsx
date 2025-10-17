import { useEffect, useState } from "react";

// Custom Hook — encapsulates fetching logic
function useUserData(userId) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log("Fetching user data for id:", userId);
    setLoading(true);

    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      });
  }, [userId]);

  return { user, loading };
}

export default function UseEffectDebugDemo() {
  const [count, _setCount] = useState(0);
  const [version, setVersion] = useState(1);

  // BUG #1: Infinite loop
  useEffect(() => {
    console.log("🔁 Infinite loop effect running. Count:", count);

    // setCount(count + 1); // causes a re-render → useEffect runs again → repeat forever
  }, [count]);

  // BUG #2: Stale data (missing dependency)
  const [staleMessage, setStaleMessage] = useState("");

  useEffect(() => {
    const id = setInterval(() => {
      console.log("⏱ Interval firing with version:", version);
      setStaleMessage(`Current version: ${version}`);
    }, 2000);

    return () => clearInterval(id);
  }, []);

  // Custom Hook example
  const { user, loading } = useUserData(version);

  return (
    <div
      style={{
        border: "2px solid #666",
        borderRadius: "10px",
        padding: "1rem",
        margin: "1rem",
        background: "#f9f9f9",
      }}
    >
      <h2>🔍 useEffect Debugging Demo</h2>
      <section style={{ marginBottom: "1rem" }}>
        <h4>Infinite Loop Example</h4>
        <p>Count: {count}</p>
        <p>
          This will keep increasing because useEffect sets state every render.
          Watch your console and React DevTools "Components" tab as it keeps
          re-rendering.
        </p>
      </section>

      <section style={{ marginBottom: "1rem" }}>
        <h4>Stale Data Example</h4>
        <p>{staleMessage}</p>
        <button onClick={() => setVersion((v) => v + 1)}>Next Version</button>
        <p>
          Interval uses stale version since effect has empty deps. Observe logs.
        </p>
      </section>

      <section>
        <h4>Custom Hook Example (Inspect in DevTools)</h4>
        {loading ? (
          <p>Loading user {version}...</p>
        ) : (
          <pre>{JSON.stringify(user, null, 2)}</pre>
        )}
      </section>
    </div>
  );
}
