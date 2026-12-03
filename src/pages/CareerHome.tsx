import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trophy, User, Briefcase, ArrowRight, ArrowLeft, Layers } from 'lucide-react';
import { useCareerStore } from '../career/store';

export default function CareerHome() {
  const { drivers, teams, seasons, modes } = useCareerStore();
  const nav = useNavigate();
  const [tab, setTab] = useState<'home' | 'drivers' | 'seasons' | 'teams'>('home');

  const myDrivers = drivers.filter((d: any) => d.role === 'driver');
  const activeSeason = seasons.find((s: any) => s.isActive);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-zinc-500">Modo Carrera</p>
          <h1 className="truncate text-[28px] font-bold tracking-tight text-zinc-100">Gestión de Pilotos</h1>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" className="btn btn-secondary h-10 px-3.5!" onClick={() => nav('/')}>
            <ArrowLeft size={18} /> Volver
          </button>
          <button type="button" className="btn btn-primary h-10 px-3.5!" onClick={() => nav('/career/create-driver')}>
            <User size={18} /> Nuevo Piloto
          </button>
        </div>
      </div>

      <div className="seg" role="tablist" aria-label="Modo carrera">
        {(['home', 'drivers', 'seasons', 'teams'] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={tab === t ? 'active' : ''}
          >
            {t === 'home' ? 'Inicio' : t === 'drivers' ? 'Pilotos' : t === 'seasons' ? 'Temporadas' : 'Equipos'}
          </button>
        ))}
      </div>

      {tab === 'home' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            className="card p-4 cursor-pointer"
            onClick={() => nav('/career/modes')}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/10 text-amber-400 ring-1 ring-amber-400/20">
                <Layers size={16} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500">Modos de Carrera</p>
                <p className="text-xl font-semibold text-zinc-100">{modes?.length || 0}</p>
              </div>
            </div>
            <p className="mt-2 text-xs text-zinc-500">Gestiona múltiples campeonatos de carrera.</p>
          </div>
          <div className="card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/10 text-amber-400 ring-1 ring-amber-400/20">
                <User size={16} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500">Tus Pilotos</p>
                <p className="text-xl font-semibold text-zinc-100">{myDrivers.length}</p>
              </div>
            </div>
          </div>
          <div className="card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-400/10 text-blue-400 ring-1 ring-blue-400/20">
                <Trophy size={16} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500">Temporada Activa</p>
                <p className="text-xl font-semibold text-zinc-100">{activeSeason ? activeSeason.name : '—'}</p>
              </div>
            </div>
          </div>
          <div className="card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-400/10 text-zinc-400 ring-1 ring-zinc-400/20">
                <Briefcase size={16} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500">Equipos</p>
                <p className="text-xl font-semibold text-zinc-100">{teams.length}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'drivers' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="section-title">Pilotos Registrados</h2>
            <button type="button" className="btn btn-secondary px-3 py-1.5 text-xs" onClick={() => nav('/career/create-driver')}>
              <Plus size={14} /> Nuevo
            </button>
          </div>
          {drivers.length === 0 && (
            <p className="py-8 text-center text-sm text-zinc-500">No hay pilotos creados. Crea tu primer piloto.</p>
          )}
          <div className="space-y-2">
            {drivers.map((d: any) => (
              <div key={d.id} className="card flex items-center justify-between gap-3 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-700 font-semibold text-zinc-200">
                    {d.name[0]?.toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-zinc-100">{d.name}{d.nickname ? ` · "${d.nickname}"` : ''}</p>
                    <p className="text-xs text-zinc-500">#{d.number} · {d.nationality} · {d.tier.toUpperCase()}</p>
                    <p className="text-xs text-zinc-500">{d.role === 'driver' ? 'Titular' : d.role === 'reserve' ? 'Reserva' : 'Probador'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`chip ${d.status === 'active' ? 'chip-open' : d.status === 'free_agent' ? 'chip-closed' : 'chip-cancelled'}`}
                  >
                    {d.status === 'active' ? 'Activo' : d.status === 'free_agent' ? 'Agente Libre' : 'Retirado'}
                  </span>
                  <ArrowRight size={16} className="shrink-0 text-zinc-600" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'seasons' && (
        <div className="space-y-4">
          <h2 className="section-title">Temporadas</h2>
          {seasons.length === 0 && (
            <p className="py-8 text-center text-sm text-zinc-500">No hay temporadas creadas.</p>
          )}
          <div className="space-y-2">
            {seasons.map((s: any) => (
              <div key={s.id} className="card flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-zinc-100">{s.name} · {s.year}</p>
                  <p className="text-xs text-zinc-500">{s.tier.toUpperCase()} · {s.isActive ? 'Activa' : 'Finalizada'}</p>
                </div>
                <ArrowRight size={16} className="shrink-0 text-zinc-600" />
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'teams' && (
        <div className="space-y-4">
          <h2 className="section-title">Equipos</h2>
          {teams.length === 0 && (
            <p className="py-8 text-center text-sm text-zinc-500">No hay equipos creados.</p>
          )}
          <div className="space-y-2">
            {teams.map((t: any) => (
              <div key={t.id} className="card flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-zinc-100">{t.name}</p>
                  <p className="text-xs text-zinc-500">{t.tier.toUpperCase()} · Presupuesto: ${t.currentBudget.toLocaleString()}</p>
                </div>
                <ArrowRight size={16} className="shrink-0 text-zinc-600" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}