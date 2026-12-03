import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCareerStore } from '../career/store';
import type { CareerModeType } from '../career/types';
import { Plus, Play } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';

const MODE_TYPES: { id: CareerModeType; label: string; color: string }[] = [
  { id: 'career', label: 'Carrera', color: 'text-blue-400' },
  { id: 'championship', label: 'Campeonato', color: 'text-amber-400' },
  { id: 'custom', label: 'Personalizado', color: 'text-zinc-400' },
] as const;

export default function CareerModes() {
  const modes = useCareerStore((s) => s.modes);
  const createMode = useCareerStore((s) => s.createMode);
  const switchMode = useCareerStore((s) => s.switchMode);
  const deleteMode = useCareerStore((s) => s.deleteMode);
  const activeModeId = useCareerStore((s) => s.activeModeId);
  const nav = useNavigate();

  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [tier, setTier] = useState<'f1' | 'f2'>('f1');
  const [type, setType] = useState<CareerModeType>('career');

  const handleCreateMode = () => {
    if (!name.trim()) return;
    createMode({
      name: name.trim(),
      tier,
      type,
      isActive: true,
      maxDrivers: 20,
      createdBy: 'user',
    });
    setOpen(false);
    setName('');
  };

  const handleDeleteMode = (id: string) => {
    if (confirm('¿Eliminar este modo de carrera? Se borrarán todos sus datos.')) {
      deleteMode(id);
    }
  };

  const enterMode = (id: string) => {
    switchMode(id);
    nav(`/career/mode/${id}`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Modos de Carrera"
        backTo="/"
        subtitle="Gestiona múltiples campeonatos de carrera"
        action={
          <button type="button" className="btn btn-primary px-4" onClick={() => setOpen(true)}>
            <Plus size={16} /> Nuevo Modo
          </button>
        }
      />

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

      {modes.length > 0 && (
        <div className="space-y-3">
          {modes.map((m) => {
            const isActive = m.id === activeModeId;
            const driverCount = useCareerStore.getState().drivers.filter((d) => d.modeId === m.id).length;
            return (
              <div key={m.id} className="card flex items-center justify-between gap-3 py-3 border-l-2 border-amber-400/50 cursor-pointer" onClick={() => enterMode(m.id)}>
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
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Nuevo Modo de Carrera">
        <div className="space-y-4">
          <div>
            <label className="label" htmlFor="mode-name">Nombre del Modo</label>
            <input
              id="mode-name"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Mi Carrera F1 2026"
              maxLength={60}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label" htmlFor="mode-tier">Categoría</label>
              <div className="seg mt-1">
                <button type="button" onClick={() => setTier('f1')} className={tier === 'f1' ? 'active' : ''}>F1</button>
                <button type="button" onClick={() => setTier('f2')} className={tier === 'f2' ? 'active' : ''}>F2</button>
              </div>
            </div>
            <div>
              <label className="label" htmlFor="mode-type">Tipo de Modo</label>
              <div className="seg mt-1">
                {MODE_TYPES.map((mt) => (
                  <button key={mt.id} type="button" onClick={() => setType(mt.id)} className={type === mt.id ? 'active' : ''}>
                    {mt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <button type="button" className="btn btn-primary w-auto py-3 px-6" onClick={handleCreateMode} disabled={!name.trim()}>
              Crear Modo
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}