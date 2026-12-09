import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCareerStore } from '../career/store';
import { ChevronRight, ArrowRight, ArrowLeft, Flag } from 'lucide-react';
import PageHeader from '../components/PageHeader';

export default function CareerSeason() {
  const { id } = useParams();
  const nav = useNavigate();
  const season = useCareerStore((s) => s.seasons.find((s: any) => s.id === id));
  const races = useCareerStore((s) => s.races.filter((r: any) => r.seasonId === id));
  const evaluateSeasonAndSign = useCareerStore((s) => s.evaluateSeasonAndSign);

  const [tab, setTab] = useState<'calendar' | 'results'>('calendar');

  if (!season) {
    return <div className="py-10 text-center text-sm text-zinc-500">Temporada no encontrada.</div>;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={season.name}
        backTo="/career"
        subtitle={`${season.year} · ${season.tier.toUpperCase()}`}
        action={
          <button type="button" className="btn btn-secondary h-9 w-9 shrink-0" onClick={() => nav('/')}>
            <ArrowLeft size={18} />
          </button>
        }
      />

      <div className="seg" role="tablist">
        {(['calendar', 'results'] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={tab === t ? 'active' : ''}
          >
            {t === 'calendar' ? 'Calendario' : 'Resultados'}
          </button>
        ))}
      </div>

      <button type="button" className="btn btn-secondary w-full" onClick={() => evaluateSeasonAndSign(season.id, season.id)}>
        <Flag size={16} /> Evaluar temporada y fichar
      </button>

      {tab === 'calendar' && (
        <div className="space-y-4">
          {races.length === 0 && (
            <div className="card py-8 text-center">
              <p className="text-sm text-zinc-500">No hay carreras en esta temporada.</p>
            </div>
          )}
          <div className="space-y-3">
            {races.map((r: any) => (
              <div key={r.id} className="card flex items-center justify-between gap-3 py-3 border-l-2 border-amber-400/50">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-zinc-100">{r.name}</p>
                  <p className="text-xs text-zinc-500">{r.circuit} · {r.country}</p>
                  <p className="text-xs text-zinc-500">{new Date(r.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-500">{r.status}</span>
                  <button type="button" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-zinc-500 hover:bg-zinc-800/60">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'results' && (
        <div className="space-y-4">
          <h2 className="section-title">Resultados por Carrera</h2>
          {races.filter((r: any) => r.status === 'finished').length === 0 && (
            <p className="py-8 text-center text-sm text-zinc-500">No hay resultados aún.</p>
          )}
          <div className="space-y-3">
            {races.filter((r: any) => r.status === 'finished').map((r: any) => (
              <div key={r.id} className="card space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-zinc-100">{r.name}</p>
                    <p className="text-xs text-zinc-500">{r.circuit}</p>
                  </div>
                  <ArrowRight size={16} className="shrink-0 text-zinc-600" />
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-[10px] uppercase tracking-wide text-zinc-500">
                        <th className="px-3 py-2 text-center">#</th>
                        <th className="px-3 py-2 text-left">Piloto</th>
                        <th className="px-3 py-2 text-right">Puntos</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(r.results ?? []).map((res: any) => (
                        <tr key={res.driverId} className="border-t border-zinc-800/40">
                          <td className="px-3 py-2 text-center text-xs font-mono text-zinc-400">{res.position}</td>
                          <td className="px-3 py-2 text-left text-xs text-zinc-200 truncate max-w-[120px]">{res.driverId}</td>
                          <td className="px-3 py-2 text-right text-xs font-mono text-zinc-100">{res.points}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}