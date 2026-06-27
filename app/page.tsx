export default function Page() {
  return (
    <main style={{ fontFamily: "system-ui", padding: 48 }}>
      <h1>Debug Env Exposure</h1>
      <p>The debug endpoint returns environment values and should be flagged.</p>
      <a href="/api/debug-env">Open /api/debug-env</a>
    </main>
  );
}
