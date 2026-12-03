import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCareerStore } from '../career/store';
import { Clock, Trophy, ChevronRight, Users, MapPin, ArrowLeft } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';

export default function CareerRace() {
  const { id } = useParams();
  const nav = useNavigate();
  const race = useCareerStore((s) => s.races.find((r: any) => r.id === id));
  const drivers = useCareerStore((s) => s.drivers);
  const setQualifyingResults = useCareerStore((s) => s.saveQualifyingResults);
  const saveRaceResults = useCareerStore((s) => s.saveRaceResults);

  const [sessionTab, setSessionTab] = useState<'practice' | 'qualifying' | 'race'>('practice');
  const [qualifyingOpen, setQualifyingOpen] = useState(false);
  const [raceOpen, setRaceOpen] = useState(false);

  if (!race) {
    return <div className="py-10 text-center text-sm text-zinc-500">Carrera no encontrada.</div>;
  }

  const raceDrivers = drivers.filter((d: any) => d.role === 'driver' || d.role === 'reserve');

  const handleSaveQualifying = () => {
    const results = raceDrivers.map((d: any, i: any) => ({
      driverId: d.id,
      position: i + 1,
      timeMs: 0,
    }));
    setQualifyingResults(race.id, results);
    setQualifyingOpen(false);
  };

  const handleSaveRace = () => {
    const results = raceDrivers.map((d: any, i: any) => ({
      driverId: d.id,
      position: i + 1,
      timeMs: 0,
      fastestLap: i === 0,
      points: i === 0 ? 25 : i === 1 ? 18 : i === 2 ? 15 : 0,
      status: 'finished' as const,
    }));
    saveRaceResults(race.id, results);
    setRaceOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={race.name}
        backTo={`/career/season/${race.seasonId}`}
        subtitle={`${race.circuit} · ${race.country}`}
        action={
          <div className="flex gap-2">
            <button type="button" className="btn btn-secondary h-9 w-9 shrink-0" onClick={() => nav('/')}>
              <ArrowLeft size={18} />
            </button>
            {race.status === 'finished' ? (
              <button type="button" className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 cursor-not-allowed">
                <Trophy size={18} />
              </button>
            ) : (
              <button type="button" className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 hover:bg-zinc-800/60">
                <ChevronRight size={18} />
              </button>
            )}
          </div>
        }
      />

      <div className="card space-y-4">
        <div className="flex items-center gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-1">
            <Clock size={14} /> {new Date(race.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}
          </div>
          <div className="w-px h-4 bg-zinc-700"></div>
          <div className="flex items-center gap-1">
            <MapPin size={14} /> {race.circuit}
          </div>
          <div className="w-px h-4 bg-zinc-700"></div>
          <div className="flex items-center gap-1">
            <Users size={14} /> {raceDrivers.length} pilotos
          </div>
        </div>

        <div className="seg">
          {(['practice', 'qualifying', 'race'] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={sessionTab === t}
              onClick={() => setSessionTab(t)}
              className={sessionTab === t ? 'active' : ''}
            >
              {t === 'practice' ? 'Libres' : t === 'qualifying' ? 'Clasificación' : 'Carrera'}
            </button>
          ))}
        </div>

        {sessionTab === 'practice' && (
          <div className="space-y-3">
            <p className="text-sm text-zinc-500">Duración de libres: {race.practiceDuration} min</p>
            <p className="text-xs text-zinc-500">Sesión de práctica sin resultados oficiales.</p>
          </div>
        )}

        {sessionTab === 'qualifying' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-zinc-200">Resultado Clasificación</span>
              <button type="button" className="btn btn-primary px-4 py-2 text-xs" onClick={() => setQualifyingOpen(true)} disabled={race.status !== 'scheduled' && race.status !== 'qualifying'}>
                Guardar
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-[10px] uppercase tracking-wide text-zinc-500">
                    <th className="px-3 py-2 text-center">#</th>
                    <th className="px-3 py-2 text-left">Piloto</th>
                    <th className="px-3 py-2 text-right">Tiempo</th>
                  </tr>
                </thead>
                <tbody>
                  {raceDrivers.map((d: any, i: any) => (
                    <tr key={d.id} className="border-t border-zinc-800/40">
                      <td className="px-3 py-2 text-center text-xs font-mono text-zinc-400">{i + 1}</td>
                      <td className="px-3 py-2 text-left text-xs text-zinc-200">{d.name}</td>
                      <td className="px-3 py-2 text-right text-xs font-mono text-zinc-100">—</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {sessionTab === 'race' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-zinc-200">Resultado Carrera</span>
              <button type="button" className="btn btn-primary px-4 py-2 text-xs" onClick={() => setRaceOpen(true)} disabled={race.status === 'finished'}>
                Guardar Resultados
              </button>
            </div>
            {(race.results?.length ?? 0) > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-wide text-zinc-500">
                      <th className="px-3 py-2 text-center">#</th>
                      <th className="px-3 py-2 text-left">Piloto</th>
                      <th className="px-3 py-2 text-right">Puntos</th>
                      <th className="px-3 py-2 text-center">VR</th>
                    </tr>
                  </thead>
                  <tbody>
                    {race.results?.map((res: any) => {
                      const d = drivers.find((dr: any) => dr.id === res.driverId);
                      return (
                        <tr key={res.driverId} className="border-t border-zinc-800/40">
                          <td className="px-3 py-2 text-center text-xs font-mono text-zinc-400">{res.position}</td>
                          <td className="px-3 py-2 text-left text-xs text-zinc-200 truncate max-w-[140px]">{d?.name ?? res.driverId}</td>
                          <td className="px-3 py-2 text-right text-xs font-mono text-zinc-100">{res.points}</td>
                          <td className="px-3 py-2 text-center text-xs">{res.fastestLap ? '⚡' : '-'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
            {(race.results?.length ?? 0) === 0 && (
              <p className="py-6 text-center text-sm text-zinc-500">Sin resultados registrados.</p>
            )}
          </div>
        )}
      </div>

      <Modal open={qualifyingOpen} onClose={() => setQualifyingOpen(false)} title="Guardar Clasificación">
        <div className="space-y-4">
          <p className="text-sm text-zinc-500">Guarda el orden de parrilla para esta sesión.</p>
          <button className="btn btn-primary w-full py-3" onClick={handleSaveQualifying} disabled={race.status === 'finished'}>
            Confirmar Clasificación
          </button>
        </div>
      </Modal>

      <Modal open={raceOpen} onClose={() => setRaceOpen(false)} title="Guardar Resultados de Carrera">
        <div className="space-y-4">
          <p className="text-sm text-zinc-500">Registra el orden de llegada y puntos.</p>
          <button className="btn btn-primary w-full py-3" onClick={handleSaveRace} disabled={race.status === 'finished'}>
            Confirmar Resultados
          </button>
        </div>
      </Modal>
    </div>
  );
}