import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-dark-bg text-text-primary flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-violet to-brand-cyan flex items-center justify-center text-white font-black text-2xl mb-6 shadow-glow-violet">
        404
      </div>
      <h1 className="text-3xl font-extrabold text-white mb-2">Página no encontrada</h1>
      <p className="text-text-secondary text-sm max-w-md mb-8">
        La ruta a la que intentas acceder no existe o fue reubicada dentro del sistema de IAgente Digital.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-brand-violet to-brand-cyan hover:opacity-95 shadow-glow-violet transition-all"
      >
        Volver al Inicio
      </Link>
    </div>
  );
}
