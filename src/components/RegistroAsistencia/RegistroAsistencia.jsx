import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import "./RegistroAsistencia.css";

const RegistroAsistencia = ({ materia }) => {
  const [estudiante, setEstudiante] = useState("");
  const [semestre, setSemestre] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [registros, setRegistros] = useState([]);

  const handleSubmit = async (evento) => {
    evento.preventDefault();

    if (!materia) return;

    setGuardando(true);
    setMensaje("");
    setError("");

    try {
      const nuevoRegistro = {
        asignatura: materia.asignatura,
        monitor: materia.monitor,
        estudiantes: estudiante,
        semestre: Number(semestre),
        fechaRegistro: new Date().toLocaleString("es-CO"),
      };

      await addDoc(collection(db, "asistencia"), nuevoRegistro);

      setRegistros([nuevoRegistro, ...registros]);
      setEstudiante("");
      setSemestre("");
      setMensaje(
        `Asistencia registrada para ${nuevoRegistro.estudiantes} en ${nuevoRegistro.asignatura}.`
      );
    } catch (excepcion) {
      console.error(excepcion);
      setError("No se pudo registrar la asistencia.");
    } finally {
      setGuardando(false);
    }
  };

  if (!materia) {
    return (
      <p className="registro__aviso">
        Primero selecciona una monitoría en el paso 1.
      </p>
    );
  }

  return (
    <div className="registro">
      <div className="registro__resumen">
        <p className="registro__resumen-titulo">Monitoría seleccionada</p>
        <p className="registro__resumen-dato">
          <strong>Asignatura:</strong> {materia.asignatura}
        </p>
        <p className="registro__resumen-dato">
          <strong>Monitor:</strong> {materia.monitor}
        </p>
        <p className="registro__resumen-dato">
          <strong>Salón:</strong> {materia.salon}
        </p>
      </div>

      <form className="registro__formulario" onSubmit={handleSubmit}>
        <div className="campo">
          <label className="campo__etiqueta" htmlFor="estudiante">
            Nombre completo
          </label>
          <input
            className="campo__control"
            id="estudiante"
            name="estudiante"
            type="text"
            placeholder="Ej: Julian Segura Polo"
            value={estudiante}
            onChange={(evento) => setEstudiante(evento.target.value)}
            required
          />
        </div>

        <div className="campo">
          <label className="campo__etiqueta" htmlFor="semestre">
            Semestre
          </label>
          <input
            className="campo__control"
            id="semestre"
            name="semestre"
            type="number"
            placeholder="Ej: 5"
            min="1"
            max="10"
            value={semestre}
            onChange={(evento) => setSemestre(evento.target.value)}
            required
          />
        </div>

        <button
          className="boton boton--principal"
          type="submit"
          disabled={guardando}
        >
          {guardando ? "Guardando..." : "Registrar Asistencia"}
        </button>
      </form>

      {mensaje && <p className="registro__mensaje">{mensaje}</p>}
      {error && (
        <p className="registro__mensaje registro__mensaje--error">{error}</p>
      )}

      {registros.length > 0 && (
        <div className="registro__historial">
          <h3 className="registro__historial-titulo">
            Registros de esta sesión
          </h3>

          <ul className="registro__historial-lista">
            {registros.map((registro, indice) => (
              <li className="registro__historial-item" key={indice}>
                <strong>{registro.estudiantes}</strong> · semestre{" "}
                {registro.semestre} · {registro.asignatura}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default RegistroAsistencia;
