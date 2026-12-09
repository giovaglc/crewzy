import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, Trophy, User, Briefcase, ArrowRight, ArrowLeft, Play, Trash2, Bot, Flag } from 'lucide-react';
import { useCareerStore } from '../career/store';
import { useStore } from '../store';
import Modal from '../components/Modal';
import type { CareerGame } from '../career/types';

export default function CareerHome() {
  const { id: mode } = useParams();
  const nav = useNavigate();
  const modes = useCareerStore((s) => s.modes);
  const drivers = useCareerStore((s) => s.drivers);
  const teams = useCareerStore((s) => s.teams);
  const seasons = useCareerStore((s) => s.seasons);
  const activeModeId = useCareerStore((s) => s.activeModeId);
  const switchMode = useCareerStore((s) => s.switchMode);
  const createMode = useCareerStore((s) => s.createMode);
  const deleteMode = useCareerStore((s) => s.deleteMode);
  const generateAIDriversForMode = useCareerStore((s) => s.generateAIDriversForMode);
  const generateF12022Grid = useCareerStore((s) => s.generateF12022Grid);
  const currentUser = useStore((s) => s.currentUser);
  const groups = useStore((s) => s.groups);
  const users = useStore((s) => s.users);

  const [tab, setTab] = useState<'home' | 'drivers' | 'seasons' | 'settings'>('home');
  const [seasonOpen, setSeasonOpen] = useState(false);
  const [seasonName, setSeasonName] = useState('Temporada 2022');
  const [open, setOpen] = useState(false);
  const [mName, setMName] = useState('');
  const [participants, setParticipants] = useState<string[]>([]);
  const [mGame, setMGame] = useState<CareerGame>('f1-2022');

  const modeId = mode || activeModeId || '';
  const modeDrivers = drivers.filter((d: any) => d.modeId === modeId);
  const modeTeams = teams.filter((t: any) => t.modeId === modeId);
  const modeSeasons = seasons.filter((s: any) => s.modeId === modeId);
  const myDrivers = modeDrivers.filter((d: any) => d.role === 'driver');
  const activeSeason = modeSeasons.find((s: any) => s.isActive);

  const handleCreateMode = () => {
    if (!mName.trim()) return;
    createMode({
      name: mName.trim(),
      tier: 'f1',
      game: mGame,
      type: 'career',
      isActive: true,
      maxDrivers: 20,
      createdBy: 'user',
      participants: participants.length > 0 ? participants : [currentUser?.id ?? ''],
    });
    setOpen(false);
    setMName('');
    setParticipants([]);
  };

  const handleDeleteMode = (id: string) => {
    if (window.confirm('¿Eliminar este modo de carrera? Se borrarán todos sus datos.')) {
      deleteMode(id);
    }
  };

  const handleAddSeason = () => {
    generateF12022Grid(modeId, seasonName);
    setSeasonOpen(false);
    setSeasonName('Temporada 2022');
  };

  const enterMode = (id: string) => {
    switchMode(id);
    nav(`/career/mode/${id}`);
  };

  const exitToGroup = () => {
    const group = groups.find((g) => g.members.some((m) => m.userId === currentUser?.id));
    if (group) nav(`/groups/${group.id}`);
    else nav('/');
  };

  // Vista de modos: al entrar al modo carrera se listan los modos creados
  if (!mode && modes.length > 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm text-zinc-500">Modo Carrera</p>
            <h1 className="truncate text-[28px] font-bold tracking-tight text-zinc-100">Tus Campeonatos</h1>
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" className="btn btn-secondary h-10 px-3.5!" onClick={exitToGroup} aria-label="Salir al grupo">
              <ArrowLeft size={18} /> Salir
            </button>
            <button type="button" className="btn btn-primary h-10 px-3.5!" onClick={() => setOpen(true)}>
              <Plus size={16} /> Nuevo Modo
            </button>
          </div>
        </div>

        {modes.length === 0 && (
          <div className="card py-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-zinc-800 mx-auto mb-4">
              <Play size={28} />
            </div>
            <p className="text-sm text-zinc-500">No hay modos de carrera creados.</p>
            <button type="button" className="btn btn-primary mt-4" onClick={() => setOpen(true)}>
              Crear Primer Modo
            </button>
          </div>
        )}

        <div className="space-y-3">
          {modes.map((m) => {
            const isActive = m.id === activeModeId;
            const driverCount = drivers.filter((d: any) => d.modeId === m.id).length;
            return (
              <div
                key={m.id}
                className="card flex items-center justify-between gap-3 py-3 border-l-2 border-amber-400/50 cursor-pointer"
                onClick={() => enterMode(m.id)}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-700 font-semibold text-zinc-200">
                    {m.name[0]?.toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-zinc-100">{m.name}</p>
                    <p className="text-xs text-zinc-500">
                      {m.tier.toUpperCase()} · {driverCount} pilotos · {m.type}
                    </p>
                    <span className={`text-[10px] px-2 py-1 rounded bg-zinc-800/50 ${isActive ? 'text-green-400 border border-green-400/30' : 'text-zinc-500 border border-zinc-700/50'}`}>
                      {isActive ? 'Activo' : 'Inactivo'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      enterMode(m.id);
                    }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-zinc-500 hover:bg-zinc-800/60"
                  >
                    <Play size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteMode(m.id);
                    }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-zinc-500 hover:bg-red-500/10 hover:text-red-400"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <Modal open={open} onClose={() => setOpen(false)} title="Nuevo Modo de Carrera">
        <div className="space-y-4">
          <div>
            <label className="label" htmlFor="mode-name">Nombre del Modo</label>
            <input
              id="mode-name"
              className="input"
              value={mName}
              onChange={(e) => setMName(e.target.value)}
              placeholder="Mi Carrera F1 2026"
              maxLength={60}
            />
          </div>
          <div>
            <label className="label">Juego</label>
            <div className="seg mt-1">
              {(['f1-2022', 'f1-2023'] as CareerGame[]).map((g) => (
                <button key={g} type="button" onClick={() => setMGame(g)} className={mGame === g ? 'active' : ''}>
                  {g === 'f1-2022' ? 'F1 2022' : 'F1 2023'}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label">Participantes</label>
            {groups.filter((g: any) => g.members.some((m: any) => m.userId === currentUser?.id)).length === 0 && (
              <p className="text-xs text-zinc-500">No se encontraron grupos para este usuario.</p>
            )}
            <div className="space-y-2">
              {groups
                .filter((g: any) => g.members.some((m: any) => m.userId === currentUser?.id))
                .flatMap((g: any) => g.members.map((m: any) => m.userId))
                .filter((uid: string, i: number, arr: string[]) => arr.indexOf(uid) === i)
                .map((uid: string) => (
                  <label key={uid} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-amber-400"
                      checked={participants.includes(uid)}
                      onChange={(e) => setParticipants(e.target.checked ? [...participants, uid] : participants.filter((p) => p !== uid))}
                    />
                    {users.find((u: any) => u.id === uid)?.name ?? uid}
                  </label>
                ))}
            </div>
          </div>
          <div className="flex justify-end">
            <button type="button" className="btn btn-primary w-auto py-3 px-6" onClick={handleCreateMode} disabled={!mName.trim()}>
              Crear Modo
            </button>
          </div>
        </div>
      </Modal>
      </div>
    );
  }

  // Pantalla completa de gestión de un modo concreto (ej: /career/mode/:id)

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-zinc-500">Modo Carrera</p>
          <h1 className="truncate text-[28px] font-bold tracking-tight text-zinc-100">{mode ? `Gestión: ${mode}` : 'Gestión de Pilotos'}</h1>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            className="btn btn-secondary h-10 px-3.5!"
            onClick={exitToGroup}
            aria-label="Salir al grupo"
          >
            <ArrowLeft size={18} /> Salir
          </button>
          <button type="button" className="btn btn-primary h-10 px-3.5!" onClick={() => nav('/career/create-driver')}>
            <User size={18} /> Nuevo Piloto
          </button>
        </div>
      </div>

      <div className="seg" role="tablist" aria-label="Modo carrera">
        {(['home', 'drivers', 'seasons', 'settings'] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={tab === t ? 'active' : ''}
          >
            {t === 'home' ? 'Inicio' : t === 'drivers' ? 'Pilotos' : t === 'seasons' ? 'Temporada' : 'Ajustes'}
          </button>
        ))}
      </div>

      {tab === 'home' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                <p className="text-xl font-semibold text-zinc-100">{modeTeams.length}</p>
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
          {modeDrivers.length === 0 && (
            <p className="py-8 text-center text-sm text-zinc-500">No hay pilotos creados. Crea tu primer piloto.</p>
          )}
          <div className="space-y-2">
            {modeDrivers.map((d: any) => (
              <div key={d.id} className="card flex items-center justify-between gap-3 py-3" onClick={() => nav(`/career/driver/${d.id}`)} role="button" tabIndex={0}>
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
                  <span className={`chip ${d.status === 'active' ? 'chip-open' : d.status === 'free_agent' ? 'chip-closed' : 'chip-cancelled'}`}>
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
          <div className="flex items-center justify-between">
            <h2 className="section-title">Temporadas</h2>
            <button type="button" className="btn btn-secondary px-3 py-1.5 text-xs" onClick={() => nav('/career/seasons')}>
              <Plus size={14} /> Nueva
            </button>
          </div>
          {modeSeasons.length === 0 && (
            <p className="py-8 text-center text-sm text-zinc-500">No hay temporadas creadas.</p>
          )}
          <div className="space-y-2">
            {modeSeasons.map((s: any) => (
              <div key={s.id} className="card flex items-center justify-between gap-3 py-3" onClick={() => nav(`/career/season/${s.id}`)} role="button" tabIndex={0}>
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

      {tab === 'settings' && (
        <div className="space-y-4">
          <div className="card p-4 space-y-4">
            <h3 className="flex items-center gap-2 font-semibold text-zinc-200">
              <Bot size={16} /> Gestión del modo
            </h3>
            <p className="text-xs text-zinc-500">
              Añade pilotos de IA al roster o genera la grilla completa de F1 2022 con sus carreras.
            </p>
            <button type="button" className="btn btn-secondary w-full" onClick={() => generateAIDriversForMode(modeId)}>
              <Bot size={16} /> Añadir pilotos IA
            </button>
            <button type="button" className="btn btn-secondary w-full" onClick={() => { setSeasonName('Temporada 2022'); setSeasonOpen(true); }}>
              <Flag size={16} /> Añadir temporada F1 2022
            </button>
          </div>
          <button type="button" className="btn btn-primary w-full py-3" onClick={() => nav('/career/settings')}>
            Ajustes avanzados del modo
          </button>
        </div>
      )}

      <Modal open={seasonOpen} onClose={() => setSeasonOpen(false)} title="Nueva Temporada F1 2022">
        <div className="space-y-4">
          <div>
            <label className="label" htmlFor="season-name">Nombre de la Temporada</label>
            <input
              id="season-name"
              className="input"
              value={seasonName}
              onChange={(e) => setSeasonName(e.target.value)}
              placeholder="Temporada 2022"
              maxLength={60}
            />
          </div>
          <div className="flex justify-end">
            <button type="button" className="btn btn-primary w-auto py-3 px-6" onClick={handleAddSeason}>
              Añadir Temporada
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
