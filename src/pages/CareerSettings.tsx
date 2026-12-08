import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Brain, Flag, Trophy } from 'lucide-react';
import { useCareerStore as useCareerStoreRaw } from '../career/store';
import type { AIDifficulty, CareerSettings } from '../career/types';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';

const AI_DIFFICULTIES: { id: AIDifficulty; label: string }[] = [
  { id: 'easy', label: 'Fácil' },
  { id: 'medium', label: 'Media' },
  { id: 'hard', label: 'Dura' },
  { id: 'legend', label: 'Leyenda' },
];

const RACE_LENGTHS: { id: 'short' | 'medium' | 'long'; label: string }[] = [
  { id: 'short', label: 'Corta' },
  { id: 'medium', label: 'Media' },
  { id: 'long', label: 'Larga' },
];

const POINTS_SYSTEMS: { id: 'f1' | 'custom'; label: string }[] = [
  { id: 'f1', label: 'F1 2022' },
  { id: 'custom', label: 'Personalizada' },
];

export default function CareerSettings() {
  const nav = useNavigate();
  const settingsList = useCareerStoreRaw((s) => s.settings);
  const modes = useCareerStoreRaw((s) => s.modes);
  const activeModeId = useCareerStoreRaw((s) => s.activeModeId);
  const createSettings = useCareerStoreRaw((s) => s.createSettings);
  const updateSettings = useCareerStoreRaw((s) => s.updateSettings);
  const teams = useCareerStoreRaw((s) => s.teams);
  const evaluateTeamPrincipal = useCareerStoreRaw((s) => s.evaluateTeamPrincipal);

  const mode = modes.find((m) => m.id === activeModeId);
  const settings: CareerSettings | undefined = settingsList.find((s) => s.modeId === (mode?.id ?? activeModeId));
  const modeTeams = teams.filter((t) => t.modeId === (mode?.id ?? activeModeId));
  const teamId = modeTeams[0]?.id ?? '';

  const [aiDifficulty, setAiDifficulty] = useState<AIDifficulty>(settings?.aiDifficulty ?? 'medium');
  const [raceLength, setRaceLength] = useState<'short' | 'medium' | 'long'>(settings?.raceLength ?? 'medium');
  const [pointsSystem, setPointsSystem] = useState<'f1' | 'custom'>(settings?.pointsSystem ?? 'f1');
  const [autoNews, setAutoNews] = useState(settings?.autoGenerateNews ?? true);
  const [autoRivalries, setAutoRivalries] = useState(settings?.autoGenerateRivalries ?? true);
  const [teamPrincipalRating, setTeamPrincipalRating] = useState<number>(settings?.teamPrincipalRating ?? 5);
  const [teamPrincipalComment, setTeamPrincipalComment] = useState<string>(settings?.teamPrincipal ?? '');
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleEvaluateTeamPrincipal = () => {
    if (!mode || !teamId) return;
    evaluateTeamPrincipal(mode.id, teamId, teamPrincipalRating, teamPrincipalComment);
  };

  const handleSave = () => {
    if (!mode) return;
    const cleanPatch: Partial<CareerSettings> = {
      aiDifficulty,
      raceLength,
      pointsSystem,
      autoGenerateNews: autoNews,
      autoGenerateRivalries: autoRivalries,
    };
    if (settings) updateSettings(mode.id, cleanPatch);
    else createSettings({ modeId: mode.id, aiDifficulty, raceLength, pointsSystem, autoGenerateNews: autoNews, autoGenerateRivalries: autoRivalries });
    setConfirmOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ajustes del Modo"
        backTo="/career"
        subtitle={mode ? `Modo: ${mode.name}` : 'Ajustes del campeonato activo'}
        action={
          <button type="button" className="btn btn-secondary h-9 w-9 shrink-0" onClick={() => nav('/')}>
            <ArrowLeft size={18} />
          </button>
        }
      />

      <div className="card space-y-4">
        <h3 className="flex items-center gap-2 font-semibold text-zinc-200">
          <Brain size={16} /> Inteligencia Artificial
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {AI_DIFFICULTIES.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setAiDifficulty(d.id)}
              className={`btn w-full py-3 ${aiDifficulty === d.id ? 'btn-primary' : 'btn-secondary'}`}
            >
              {d.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-zinc-500">Dificultad con la que los pilotos de IA compiten.</p>
      </div>

      <div className="card space-y-4">
        <h3 className="flex items-center gap-2 font-semibold text-zinc-200">
          <Flag size={16} /> Carreras
        </h3>
        <div>
          <label className="label">Longitud de la carrera</label>
          <div className="seg mt-1">
            {RACE_LENGTHS.map((r) => (
              <button key={r.id} type="button" onClick={() => setRaceLength(r.id)} className={raceLength === r.id ? 'active' : ''}>
                {r.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="label">Sistema de puntos</label>
          <div className="seg mt-1">
            {POINTS_SYSTEMS.map((p) => (
              <button key={p.id} type="button" onClick={() => setPointsSystem(p.id)} className={pointsSystem === p.id ? 'active' : ''}>
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card space-y-4">
        <h3 className="flex items-center gap-2 font-semibold text-zinc-200">
          <Trophy size={16} /> Automatizaciones
        </h3>
        <label className="flex items-center justify-between gap-3 text-sm">
          <span className="text-zinc-300">Generar noticias automáticamente</span>
          <button
            type="button"
            role="switch"
            aria-checked={autoNews}
            onClick={() => setAutoNews(!autoNews)}
            className={`relative h-6 w-11 shrink-0 rounded-full transition ${autoNews ? 'bg-amber-400' : 'bg-zinc-700'}`}
          >
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${autoNews ? 'left-5' : 'left-0.5'}`} />
          </button>
        </label>
        <label className="flex items-center justify-between gap-3 text-sm">
          <span className="text-zinc-300">Generar rivalidades automáticamente</span>
          <button
            type="button"
            role="switch"
            aria-checked={autoRivalries}
            onClick={() => setAutoRivalries(!autoRivalries)}
            className={`relative h-6 w-11 shrink-0 rounded-full transition ${autoRivalries ? 'bg-amber-400' : 'bg-zinc-700'}`}
          >
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${autoRivalries ? 'left-5' : 'left-0.5'}`} />
          </button>
        </label>
      </div>

      <div className="card space-y-4">
        <h3 className="flex items-center gap-2 font-semibold text-zinc-200">
          <Brain size={16} /> Jefe de Equipo
        </h3>
        {modeTeams.length === 0 && <p className="text-xs text-zinc-500">No hay equipos en este modo.</p>}
        <div>
          <label className="label">Evaluación del jefe de equipo</label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={1}
              max={10}
              value={teamPrincipalRating}
              onChange={(e) => setTeamPrincipalRating(parseInt(e.target.value, 10))}
              className="w-full accent-amber-400"
              aria-label="Evaluación del jefe de equipo"
            />
            <span className="text-sm font-semibold text-zinc-100">{teamPrincipalRating}/10</span>
          </div>
        </div>
        <div>
          <label className="label" htmlFor="team-principal-comment">Comentario</label>
          <textarea
            id="team-principal-comment"
            className="input"
            rows={2}
            value={teamPrincipalComment}
            onChange={(e) => setTeamPrincipalComment(e.target.value)}
            placeholder="Ej: Gran confianza en el piloto..."
            maxLength={200}
          />
        </div>
        <button type="button" className="btn btn-secondary w-full" onClick={handleEvaluateTeamPrincipal}>
          <Brain size={16} /> Evaluar Jefe de Equipo
        </button>
      </div>

      <button type="button" className="btn btn-primary w-full py-3" onClick={() => setConfirmOpen(true)}>
        Guardar Ajustes
      </button>

      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Guardar Ajustes">
        <div className="space-y-4">
          <p className="text-sm text-zinc-400">¿Aplicar estos ajustes al modo activo?</p>
          <div className="flex justify-end gap-2">
            <button type="button" className="btn btn-secondary" onClick={() => setConfirmOpen(false)}>Cancelar</button>
            <button type="button" className="btn btn-primary" onClick={handleSave}>Guardar</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
