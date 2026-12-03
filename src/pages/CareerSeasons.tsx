import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCareerStore } from '../career/store';
import { Plus, Calendar, Trophy, ChevronRight, ArrowLeft } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';

export default function CareerSeasons() {
  const seasons = useCareerStore((s) => s.seasons);
  const createSeason = useCareerStore((s) => s.createSeason);
  const activeModeId = useCareerStore((s) => s.activeModeId);
  const nav = useNavigate();

  const [open, setOpen] = useState(false);
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [tier, setTier] = useState<'f1' | 'f2'>('f1');

  const handleCreateSeason = () => {
    if (!year.trim()) return;
    createSeason({
      modeId: activeModeId || '',
      name: `Temporada ${year}`,
      year: parseInt(year, 10),
      tier,
      isActive: true,
    });
    setOpen(false);
    setYear(new Date().getFullYear().toString());
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Temporadas"
        backTo="/career"
        subtitle="Gestiona temporadas de F1 y F2"
        action={
          <div className="flex gap-2">
            <button type="button" className="btn btn-secondary h-9 w-9 shrink-0" onClick={() => nav('/')}>
              <ArrowLeft size={18} />
            </button>
            <button type="button" className="btn btn-primary px-4" onClick={() => setOpen(true)}>
              <Plus size={16} /> Nueva Temporada
            </button>
          </div>
        }
      />

      {seasons.length === 0 && (
        <div className="card py-12 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-zinc-800 mx-auto mb-4">
            <Calendar size={28} />
          </div>
          <p className="text-sm text-zinc-500">No hay temporadas creadas.</p>
          <button type="button" className="btn btn-primary mt-4" onClick={() => setOpen(true)}>
            Crear Primera Temporada
          </button>
        </div>
      )}

      {seasons.length > 0 && (
        <div className="space-y-3">
          {seasons.map((s: any) => (
            <div key={s.id} className="card flex items-center justify-between gap-3 py-3 border-l-2 border-amber-400/50">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-700 font-semibold text-zinc-200">
                  {s.year}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-zinc-100">{s.name}</p>
                  <p className="text-xs text-zinc-500">{s.tier.toUpperCase()} · {s.isActive ? 'Activa' : 'Finalizada'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-zinc-500 hover:bg-zinc-800/60">
                  <Trophy size={16} />
                </button>
                <ChevronRight size={16} className="shrink-0 text-zinc-600" />
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Nueva Temporada">
        <div className="space-y-4">
          <div>
            <label className="label" htmlFor="season-year">Año</label>
            <input
              id="season-year"
              type="number"
              min="1950"
              max="2100"
              className="input"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="2026"
            />
          </div>
          <div>
            <label className="label" htmlFor="season-tier">Categoría</label>
            <div className="seg mt-1">
              <button type="button" onClick={() => setTier('f1')} className={tier === 'f1' ? 'active' : ''}>F1</button>
              <button type="button" onClick={() => setTier('f2')} className={tier === 'f2' ? 'active' : ''}>F2</button>
            </div>
          </div>
          <div className="flex justify-end">
            <button type="button" className="btn btn-primary w-auto py-3 px-6" onClick={handleCreateSeason}>
              Crear Temporada
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}