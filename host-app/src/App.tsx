import React from "react";
import { Header } from "header-mfe";

function App() {
  return (
    <div>
      <Header title="Welcome to the Package-Based MFE!" />
      <main style={{ padding: "20px" }}>
        <p>This header is coming from a separate npm package 🎯</p>
      </main>
    </div>
  );
}

export default App;
