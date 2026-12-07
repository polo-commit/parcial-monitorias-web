import { useState } from "react";
import SelectorMonitoria from "./components/SelectorMonitoria/SelectorMonitoria";
import RegistroAsistencia from "./components/RegistroAsistencia/RegistroAsistencia";
import "./App.css";

const App = () => {
  const [materiaSeleccionada, setMateriaSeleccionada] = useState(null);

  return (
    <div className="app">
      <header className="app__cabecera">
        <span className="app__etiqueta">Firebase · Firestore</span>
        <h1 className="app__titulo">Control de Asistencia a Monitorías</h1>
        <p className="app__subtitulo">
          Registra tu asistencia a las sesiones de refuerzo
        </p>
      </header>

      <main className="app__contenido">
        <section className="panel">
          <h2 className="panel__titulo">
            <span className="panel__numero">1</span>
            Selecciona la monitoría
          </h2>

          <SelectorMonitoria
            seleccionada={materiaSeleccionada}
            onSeleccionar={setMateriaSeleccionada}
          />
        </section>

        <section className="panel">
          <h2 className="panel__titulo">
            <span className="panel__numero">2</span>
            Registra tu asistencia
          </h2>

          <RegistroAsistencia materia={materiaSeleccionada} />
        </section>
      </main>

      <footer className="app__pie">
        <p>Programación Web · Firebase Firestore</p>
      </footer>
    </div>
  );
};

export default App;
