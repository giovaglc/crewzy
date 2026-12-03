import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCareerStore } from '../career/store';
import { Plus, Briefcase, Users, ChevronRight, ArrowLeft } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';

export default function CareerTeams() {
  const teams = useCareerStore((s) => s.teams);
  const createTeam = useCareerStore((s) => s.createTeam);
  const activeModeId = useCareerStore((s) => s.activeModeId);
  const nav = useNavigate();

  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [tier, setTier] = useState<'f1' | 'f2'>('f1');

  const handleCreateTeam = () => {
    if (!name.trim()) return;
    createTeam({
      modeId: activeModeId || '',
      name: name.trim(),
      tier,
      baseBudget: tier === 'f1' ? 150000000 : 50000000,
      currentBudget: tier === 'f1' ? 150000000 : 50000000,
    });
    setOpen(false);
    setName('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Equipos"
        backTo="/career"
        subtitle="Gestiona los equipos de F1 y F2"
        action={
          <div className="flex gap-2">
            <button type="button" className="btn btn-secondary h-9 w-9 shrink-0" onClick={() => nav('/')}>
              <ArrowLeft size={18} />
            </button>
            <button type="button" className="btn btn-primary px-4" onClick={() => setOpen(true)}>
              <Plus size={16} /> Nuevo Equipo
            </button>
          </div>
        }
      />

      {teams.length === 0 && (
        <div className="card py-12 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-zinc-800 mx-auto mb-4">
            <Briefcase size={28} />
          </div>
          <p className="text-sm text-zinc-500">No hay equipos creados.</p>
          <button type="button" className="btn btn-primary mt-4" onClick={() => setOpen(true)}>
            Crear Primer Equipo
          </button>
        </div>
      )}

      {teams.length > 0 && (
        <div className="space-y-3">
          {teams.map((t: any) => (
            <div key={t.id} className="card flex items-center justify-between gap-3 py-3 border-l-2 border-amber-400/50">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-700 font-semibold text-zinc-200">
                  {t.name[0]?.toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-zinc-100">{t.name}</p>
                  <p className="text-xs text-zinc-500">{t.tier.toUpperCase()} · Presupuesto: ${t.currentBudget.toLocaleString('es-ES')}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-zinc-500 hover:bg-zinc-800/60">
                  <Users size={16} />
                </button>
                <ChevronRight size={16} className="shrink-0 text-zinc-600" />
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Nuevo Equipo">
        <div className="space-y-4">
          <div>
            <label className="label" htmlFor="team-name">Nombre del Equipo</label>
            <input
              id="team-name"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Scuderia Ferrari"
              maxLength={60}
            />
          </div>
          <div>
            <label className="label" htmlFor="team-tier">Categoría</label>
            <div className="seg mt-1">
              <button type="button" onClick={() => setTier('f1')} className={tier === 'f1' ? 'active' : ''}>F1</button>
              <button type="button" onClick={() => setTier('f2')} className={tier === 'f2' ? 'active' : ''}>F2</button>
            </div>
          </div>
          <div className="flex justify-end">
            <button type="button" className="btn btn-primary w-auto py-3 px-6" onClick={handleCreateTeam} disabled={!name.trim()}>
              Crear Equipo
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}