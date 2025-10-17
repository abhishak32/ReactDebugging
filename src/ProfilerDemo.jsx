import { useState, useEffect, useMemo } from "react";

// Deep leaf simulating expensive computation
function ExpensiveLeaf({ label, value }) {
  console.log(`🔁 ExpensiveLeaf ${label} rendered`);

  const start = performance.now();
  while (performance.now() - start < 25) {
    // simulate heavy work
  }

  return (
    <div
      style={{
        border: "1px solid #bbb",
        borderRadius: "6px",
        padding: "4px 8px",
        margin: "4px",
        background: "#fff",
      }}
    >
      🌿 {label}: {value}
    </div>
  );
}

function SubTree({ data }) {
  console.log("🌳 SubTree rendered");
  return (
    <div
      style={{
        border: "1px dashed #aaa",
        padding: "6px",
        margin: "6px",
        borderRadius: "8px",
      }}
    >
      <h4>Branch</h4>
      {data.map((d, i) => (
        <ExpensiveLeaf key={i} label={d.label} value={d.value} />
      ))}
    </div>
  );
}

function MiddleLayer({ items, onUpdate }) {
  console.log("🪵 MiddleLayer rendered");
  return (
    <div
      style={{
        border: "2px solid #888",
        padding: "8px",
        margin: "8px",
        borderRadius: "10px",
        background: "#f7f7f7",
      }}
    >
      <h3>Middle Layer</h3>
      <button onClick={onUpdate}>Update Parent State</button>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {items.map((group, i) => (
          <SubTree key={i} data={group} />
        ))}
      </div>
    </div>
  );
}

export default function ComplexProfilerDemo() {
  const [parentCount, setParentCount] = useState(0);
  const [staticData] = useState([
    [
      { label: "Leaf 1A", value: 10 },
      { label: "Leaf 1B", value: 20 },
    ],
    [
      { label: "Leaf 2A", value: 30 },
      { label: "Leaf 2B", value: 40 },
    ],
  ]);

  useEffect(() => {
    const id = setInterval(() => {
      setParentCount((c) => c + 1);
    }, 1500);
    return () => clearInterval(id);
  }, []);

  const handleManualUpdate = () => {
    setParentCount((c) => c + 1);
  };

  const derivedValue = useMemo(() => {
    let sum = 0;
    for (let group of staticData) {
      for (let item of group) {
        sum += item.value;
      }
    }
    return sum;
  }, [staticData]);

  console.log("🌲 Parent rendered");

  return (
    <div
      style={{
        padding: "1.5rem",
        border: "3px solid #555",
        borderRadius: "12px",
        margin: "1rem",
        background: "#f0f0f0",
      }}
    >
      <h2>⚙️ Complex Profiler Demo</h2>
      <p>
        Parent count: <strong>{parentCount}</strong>
      </p>
      <p>Total derived value: {derivedValue}</p>
      <MiddleLayer items={staticData} onUpdate={handleManualUpdate} />
    </div>
  );
}
