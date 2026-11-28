
function ManchegaTrailCard() {
	return (
		<div className="flex w-full justify-center px-4 py-8">
			<article className="w-full rounded-2xl border border-lime-200 bg-white p-6 text-center shadow-md transition-transform duration-200 hover:-translate-y-1.5 hover:shadow-xl sm:p-8 md:w-3/4 lg:w-1/2">

				<header className="mb-6">
					<h1 className="text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">
						La Manchega Trail
					</h1>
				</header>

				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

					{/* Resultados Generales */}
					<a
						href="https://cronometrajeinstantaneo.com/resultados/trail-la-manchega/filtros"
						target="_blank"
						rel="noopener noreferrer"
						className="flex min-h-20 items-center justify-center rounded-xl border border-lime-300 bg-lime-50 px-4 py-5 text-sm font-bold uppercase tracking-wider text-lime-800 transition-all duration-200 hover:border-lime-500 hover:bg-lime-100 hover:shadow-md"
					>
						Resultados Generales
					</a>

					{/* Resultados Individuales */}
					<a
						href="https://cronometrajeinstantaneo.com/resultados/trail-la-manchega/consulta"
						target="_blank"
						rel="noopener noreferrer"
						className="flex min-h-20 items-center justify-center rounded-xl border border-lime-300 bg-lime-50 px-4 py-5 text-sm font-bold uppercase tracking-wider text-lime-800 transition-all duration-200 hover:border-lime-500 hover:bg-lime-100 hover:shadow-md"
					>
						Resultados Individuales
					</a>

				</div>
			</article>
		</div>
	);
}

export default ManchegaTrailCard;
