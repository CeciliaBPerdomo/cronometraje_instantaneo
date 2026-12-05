import { useState } from 'react'
import camperoImg from '../assets/campero.jpeg'

function Campero() {
  const [mostrarResultados, setMostrarResultados] = useState(false)

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-6">
      <header className="mb-6 w-full max-w-3xl text-center">
        <img
          src={camperoImg}
          alt="Duatlón Campero Cufré"
          className="mx-auto w-1/2 rounded-2xl bg-white object-cover shadow-md"
        />
        <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">06 de diciembre</h3>
      </header>

      <section className="grid w-full max-w-3xl grid-cols-1 gap-5 sm:grid-cols-2" aria-label="Modalidades de Duatlón Campero Cufré">
        <a
          href="https://cronometrajeinstantaneo.com/inscripciones/duatlon-campero"
          target="_blank"
          rel="noreferrer"
          className="flex min-h-24 items-center justify-center rounded-2xl border border-lime-300 bg-lime-50 px-6 py-6 text-center text-3xl font-extrabold uppercase tracking-wide text-lime-900 shadow-md transition-transform duration-200 hover:-translate-y-1 hover:bg-lime-100 hover:shadow-xl"
        >
          Individual
        </a>

        <a
          href="https://cronometrajeinstantaneo.com/inscripciones/duatlon-campero/dupla"
          target="_blank"
          rel="noreferrer"
          className="flex min-h-24 items-center justify-center rounded-2xl border border-lime-300 bg-lime-50 px-6 py-6 text-center text-3xl font-extrabold uppercase tracking-wide text-lime-900 shadow-md transition-transform duration-200 hover:-translate-y-1 hover:bg-lime-100 hover:shadow-xl"
        >
          Postas
        </a>
      </section>

      <section className="mt-5 w-full max-w-3xl text-center" aria-label="Resultados de Duatlón Campero Cufré">
        <button
          type="button"
          aria-expanded={mostrarResultados}
          onClick={() => setMostrarResultados(!mostrarResultados)}
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-lime-300 bg-lime-50 px-5 py-2 text-sm font-bold uppercase tracking-wide text-lime-800 transition-colors hover:bg-lime-100"
        >
          Resultados
        </button>
        {mostrarResultados && (
          <div className="mt-4 grid grid-cols-1 gap-3 text-sm font-semibold uppercase tracking-[0.2em] sm:grid-cols-2">
            <a
              href="https://cronometrajeinstantaneo.com/resultados/duatlon-campero/filtros"
              target="_blank"
              rel="noreferrer"
              className="flex min-h-16 items-center justify-center rounded-xl border border-lime-300 bg-lime-50 px-4 py-4 text-lime-800 transition-colors duration-200 hover:bg-lime-100"
            >
              Resultados generales
            </a>
            <a
              href="https://cronometrajeinstantaneo.com/resultados/duatlon-campero/consulta"
              target="_blank"
              rel="noreferrer"
              className="flex min-h-16 items-center justify-center rounded-xl border border-lime-300 bg-lime-50 px-4 py-4 text-lime-800 transition-colors duration-200 hover:bg-lime-100"
            >
              Resultados individuales
            </a>
          </div>
        )}
      </section>
    </div>
  )
}

export default Campero