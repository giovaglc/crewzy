import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCareerStore } from '../career/store';
import { ChevronLeft, ArrowLeft } from 'lucide-react';
import PageHeader from '../components/PageHeader';

export default function CreateRace() {
  const nav = useNavigate();
  const seasons = useCareerStore((s) => s.seasons);
  const activeModeId = useCareerStore((s) => s.activeModeId);
  const createRace = useCareerStore((s) => s.createRace);

  const [step, setStep] = useState<'season' | 'details'>('season');
  const [seasonId, setSeasonId] = useState('');
  const [name, setName] = useState('');
  const [circuit, setCircuit] = useState('');
  const [country, setCountry] = useState('');
  const [date, setDate] = useState('');
  const [practiceDuration, setPracticeDuration] = useState('60');
  const [qualifyingDuration, setQualifyingDuration] = useState('60');
  const [raceDuration, setRaceDuration] = useState('90');

  const activeSeason = seasons.find((s: any) => s.isActive);

  const handleCreateRace = () => {
    if (!name.trim() || !circuit.trim() || !country.trim() || !date.trim()) return;
    createRace({
      modeId: activeModeId || '',
      seasonId: seasonId || activeSeason?.id || '',
      name: name.trim(),
      circuit,
      country,
      date: new Date(date).getTime(),
      practiceDuration: parseInt(practiceDuration, 10),
      qualifyingDuration: parseInt(qualifyingDuration, 10),
      raceDuration: parseInt(raceDuration, 10),
      location: {
        lat: 0,
        lng: 0,
        address: circuit,
        name: circuit,
      },
      members: [],
      status: 'scheduled',
    });
    nav('/career');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Nuevo Gran Premio"
        backTo="/career"
        action={
          <button type="button" className="btn btn-secondary h-9 w-9 shrink-0" onClick={() => nav('/')}>
            <ArrowLeft size={18} />
          </button>
        }
      />

      {step === 'season' && (
        <div className="card p-6">
          <h2 className="section-title mb-4">Seleccionar Temporada</h2>
          {seasons.length === 0 && (
            <div className="py-8 text-center text-sm text-zinc-500">
              No hay temporadas. Crea una primero en la pestaña Temporadas.
            </div>
          )}
          <div className="space-y-3">
            {seasons.map((s: any) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSeasonId(s.id);
                  setStep('details');
                }}
                className={`w-full text-left px-4 py-3 rounded-xl border border-zinc-800/50 bg-zinc-800/30 hover:bg-zinc-800/60 transition ${seasonId === s.id ? 'border-amber-400/50 bg-amber-400/10' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-zinc-100">{s.name}</p>
                    <p className="text-xs text-zinc-500">{s.year} · {s.tier.toUpperCase()}</p>
                  </div>
                  {seasonId === s.id && <ChevronRight size={16} className="text-amber-400" />}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 'details' && (
        <div className="space-y-4">
          <div>
            <label className="label" htmlFor="race-name">Nombre del Gran Premio</label>
            <input
              id="race-name"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Gran Premio de España"
              maxLength={60}
            />
          </div>
          <div>
            <label className="label" htmlFor="race-circuit">Circuito</label>
            <input
              id="race-circuit"
              className="input"
              value={circuit}
              onChange={(e) => setCircuit(e.target.value)}
              placeholder="Circuito de Barcelona-Cataluña"
              maxLength={60}
            />
          </div>
          <div>
            <label className="label" htmlFor="race-country">País</label>
            <input
              id="race-country"
              className="input"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="España"
              maxLength={60}
            />
          </div>
          <div>
            <label className="label" htmlFor="race-date">Fecha y Hora</label>
            <input id="race-date" type="datetime-local" className="input" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="label" htmlFor="practice-duration">Libres (min)</label>
              <input id="practice-duration" type="number" className="input" value={practiceDuration} onChange={(e) => setPracticeDuration(e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="qualifying-duration">Clasificación (min)</label>
              <input id="qualifying-duration" type="number" className="input" value={qualifyingDuration} onChange={(e) => setQualifyingDuration(e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="race-duration">Carrera (min)</label>
              <input id="race-duration" type="number" className="input" value={raceDuration} onChange={(e) => setRaceDuration(e.target.value)} />
            </div>
          </div>
          <div className="flex justify-between">
            <button type="button" className="btn btn-ghost" onClick={() => setStep('season')}><ChevronLeft size={16} /> Atrás</button>
            <button type="button" className="btn btn-primary px-6" onClick={handleCreateRace} disabled={!name.trim() || !circuit.trim() || !country.trim() || !date.trim()}>
              Crear Carrera <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

import { ChevronRight } from 'lucide-react';