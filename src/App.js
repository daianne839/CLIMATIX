import { useState } from "react";

function App() {
  const [ciudad, setCiudad] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>App del Clima 🌦️</h1>

      <input
        type="text"
        placeholder="Escribe una ciudad"
        value={ciudad}
        onChange={(e) => setCiudad(e.target.value)}
      />

      <br /><br />

      <button>Buscar</button>
    </div>
  );
}

export default App;