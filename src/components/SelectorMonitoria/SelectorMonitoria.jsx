import { useEffect, useState } from "react";
import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import "./SelectorMonitoria.css";

const materiasEjemplo = [
  { asignatura: "Programación Web", monitor: "Carlos Ramírez", salon: "Salón 201" },
  { asignatura: "Bases de Datos", monitor: "Laura Gómez", salon: "Salón 305" },
  { asignatura: "Estructuras de Datos", monitor: "Andrés Torres", salon: "Salón 102" },
  { asignatura: "Cálculo Diferencial", monitor: "Valentina Ruiz", salon: "Salón 401" },
];

const SelectorMonitoria = ({ seleccionada, onSeleccionar }) => {
  const [materias, setMaterias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargarMaterias = async () => {
      try {
        const snapshot = await getDocs(collection(db, "materias"));

        const lista = snapshot.docs.map((documento) => ({
          id: documento.id,
          ...documento.data(),
        }));

        setMaterias(lista);
      } catch (excepcion) {
        console.error(excepcion);
        setError("No se pudieron cargar las materias.");
      } finally {
        setCargando(false);
      }
    };

    cargarMaterias();
  }, []);

  const precargarMaterias = async () => {
    try {
      for (const materia of materiasEjemplo) {
        await addDoc(collection(db, "materias"), materia);
      }

      const snapshot = await getDocs(collection(db, "materias"));
      setMaterias(
        snapshot.docs.map((documento) => ({
          id: documento.id,
          ...documento.data(),
        }))
      );
    } catch (excepcion) {
      console.error(excepcion);
      setError("No se pudieron guardar las materias de ejemplo.");
    }
  };

  if (cargando) {
    return <p className="selector__aviso">Cargando materias...</p>;
  }

  if (error) {
    return <p className="selector__aviso selector__aviso--error">{error}</p>;
  }

  if (materias.length === 0) {
    return (
      <div className="selector__vacio">
        <p>No hay materias registradas en la colección.</p>
        <button
          className="boton boton--secundario"
          type="button"
          onClick={precargarMaterias}
        >
          Cargar materias de ejemplo
        </button>
      </div>
    );
  }

  return (
    <div className="selector">
      <p className="selector__ayuda">
        Elige la monitoría a la que vas a asistir:
      </p>

      <div className="selector__lista">
        {materias.map((materia) => {
          const activa = seleccionada?.id === materia.id;

          return (
            <button
              key={materia.id}
              type="button"
              className={
                activa
                  ? "selector__opcion selector__opcion--activa"
                  : "selector__opcion"
              }
              onClick={() => onSeleccionar(materia)}
            >
              <span className="selector__avatar">
                {materia.asignatura.charAt(0)}
              </span>

              <span className="selector__datos">
                <span className="selector__asignatura">
                  {materia.asignatura}
                </span>
                <span className="selector__monitor">
                  Monitor: {materia.monitor}
                </span>
              </span>

              <span className="selector__salon">{materia.salon}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SelectorMonitoria;
