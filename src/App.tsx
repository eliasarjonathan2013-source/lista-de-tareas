import { useEffect, useState, type FormEvent } from "react";

type Tarea = {
  id: string;
  texto: string;
  hecha: boolean;
};

type Filtro = "todas" | "pendientes" | "hechas";

const CLAVE = "lista-tareas:v1";

const FILTROS: { valor: Filtro; etiqueta: string }[] = [
  { valor: "todas", etiqueta: "Todas" },
  { valor: "pendientes", etiqueta: "Pendientes" },
  { valor: "hechas", etiqueta: "Hechas" },
];

function esTarea(valor: unknown): valor is Tarea {
  if (typeof valor !== "object" || valor === null) return false;
  const t = valor as Record<string, unknown>;
  return (
    typeof t.id === "string" &&
    typeof t.texto === "string" &&
    typeof t.hecha === "boolean"
  );
}

function cargar(): Tarea[] {
  try {
    const crudo = localStorage.getItem(CLAVE);
    const datos: unknown = crudo ? JSON.parse(crudo) : [];
    return Array.isArray(datos) ? datos.filter(esTarea) : [];
  } catch {
    return [];
  }
}

function guardar(tareas: Tarea[]) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(tareas));
  } catch {
    // Sin espacio o almacenamiento bloqueado: la lista sigue en memoria.
  }
}

function nuevoId() {
  return typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export default function App() {
  const [tareas, setTareas] = useState<Tarea[]>(cargar);
  const [texto, setTexto] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("todas");

  useEffect(() => {
    guardar(tareas);
  }, [tareas]);

  function anadir(e: FormEvent) {
    e.preventDefault();
    const limpio = texto.trim();
    if (!limpio) return;
    setTareas((prev) => [
      { id: nuevoId(), texto: limpio, hecha: false },
      ...prev,
    ]);
    setTexto("");
  }

  function alternar(id: string) {
    setTareas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t))
    );
  }

  function borrar(id: string) {
    setTareas((prev) => prev.filter((t) => t.id !== id));
  }

  function limpiarHechas() {
    setTareas((prev) => prev.filter((t) => !t.hecha));
  }

  const visibles =
    filtro === "pendientes"
      ? tareas.filter((t) => !t.hecha)
      : filtro === "hechas"
        ? tareas.filter((t) => t.hecha)
        : tareas;

  const pendientes = tareas.filter((t) => !t.hecha).length;
  const hechas = tareas.length - pendientes;

  return (
    <main className="app">
      <header>
        <h1>Mis tareas</h1>
        <p className="contador">
          {pendientes === 0
            ? "Todo al día 🎉"
            : `${pendientes} ${pendientes === 1 ? "tarea pendiente" : "tareas pendientes"}`}
        </p>
      </header>

      <form className="nueva" onSubmit={anadir}>
        <input
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="¿Qué tienes que hacer?"
          aria-label="Nueva tarea"
        />
        <button type="submit">Añadir</button>
      </form>

      <nav className="filtros">
        {FILTROS.map(({ valor, etiqueta }) => (
          <button
            key={valor}
            className={filtro === valor ? "activo" : ""}
            onClick={() => setFiltro(valor)}
          >
            {etiqueta}
          </button>
        ))}
      </nav>

      <ul className="lista">
        {visibles.map((t) => (
          <li key={t.id} className={t.hecha ? "hecha" : ""}>
            <label>
              <input
                type="checkbox"
                checked={t.hecha}
                onChange={() => alternar(t.id)}
              />
              <span>{t.texto}</span>
            </label>
            <button
              className="borrar"
              onClick={() => borrar(t.id)}
              aria-label={`Borrar ${t.texto}`}
            >
              ✕
            </button>
          </li>
        ))}
        {visibles.length === 0 && (
          <li className="vacio">No hay tareas en esta vista.</li>
        )}
      </ul>

      {hechas > 0 && (
        <footer>
          <button className="limpiar" onClick={limpiarHechas}>
            Borrar completadas
          </button>
        </footer>
      )}
    </main>
  );
}
