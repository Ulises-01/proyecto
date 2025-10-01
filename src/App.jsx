
import { useState } from 'react';
import { Heart, Code, Sparkles } from 'lucide-react';

export default function MiPagina() {
  const [contador, setContador] = useState(0);

  return (
    <div className="min-h-screen bg-neutral-950 p-4 md:p-8">
      <div className="max-w-4xl mx-auto w-full">
        {/* Encabezado */}
        <header className="text-center mb-12 pt-12">
          <h1 className="text-5xl font-bold text-neutral-100 mb-4">
            ¡Hola Mundo!
          </h1>
          <p className="text-xl text-neutral-500">
            Pagina web posible gracias a Azure
          </p>
        </header>

        {/* Tarjetas */}
        <div className="grid gap-6 mb-8">
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 hover:border-neutral-700 transition-colors">
            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-2xl font-semibold text-neutral-200">
                Azure
              </h2>
            </div>
            <p className="text-neutral-500">
              Azure es una nube pública de pago por uso que te permite compilar, implementar y administrar rápidamente aplicaciones en una red global de Datacenters (centros de datos) de Microsoft.
            </p>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 hover:border-neutral-700 transition-colors">
            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-2xl font-semibold text-neutral-200">
                Caracteristicas
              </h2>
            </div>
            <ul className="text-neutral-500 space-y-2">
              <li>- Escalabilidad y flexibilidad</li>
              <li>- Alta disponibilidad</li>
              <li>- Soporte de multiples S.O</li>
            </ul>
          </div>
        </div>

        {/* Contador interactivo */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-8 text-center">
          <h3 className="text-xl font-semibold text-neutral-200 mb-4">
            Contador de toques 
          </h3>
          <p className="text-5xl font-bold text-neutral-100 mb-6">
            {contador}
          </p>
          <button
            onClick={() => setContador(contador + 1)}
            className="bg-neutral-800 text-neutral-200 px-6 py-3 rounded-lg font-semibold hover:bg-neutral-700 transition-colors border border-neutral-700"
          >
            Click
          </button>
          {contador > 0 && (
            <button
              onClick={() => setContador(0)}
              className="ml-4 bg-neutral-800 text-neutral-500 px-6 py-3 rounded-lg font-semibold hover:bg-neutral-700 transition-colors border border-neutral-700"
            >
              Reiniciar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}