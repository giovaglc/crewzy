import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCareerStore } from '../career/store';
import { useStore } from '../store';
import PageHeader from '../components/PageHeader';

const NATIONALITIES = ['España', 'Reino Unido', 'Alemania', 'Italia', 'Francia', 'Países Bajos', 'Mónaco', 'Australia', 'Finlandia', 'Brasil'];

export default function CreateDriver() {
  const nav = useNavigate();
  const createDriver = useCareerStore((s) => s.createDriver);
  const drivers = useCareerStore((s) => s.drivers);
  const teams = useCareerStore((s) => s.teams);
  const activeModeId = useCareerStore((s) => s.activeModeId);
  const currentUser = useStore((s) => s.currentUser);

  const [step, setStep] = useState<'info' | 'team' | 'summary'>('info');
  const [name, setName] = useState('');
  const [nickname, setNickname] = useState('');
  const [nationality, setNationality] = useState(NATIONALITIES[0]);
  const [number, setNumber] = useState('');
  const [tier, setTier] = useState<'f1' | 'f2'>('f1');
  const [drivingStyle, setDrivingStyle] = useState<'aggressive' | 'consistent' | 'qualifier' | 'racer'>('consistent');
  const [backstory, setBackstory] = useState('');
  const [strength, setStrength] = useState('');
  const [weakness, setWeakness] = useState('');
  const [startTeamId, setStartTeamId] = useState('');

  const handleCreateDriver = () => {
    if (!name.trim() || !number.trim()) return;
    // Una persona solo puede crear un piloto por modo
    const existing = drivers.find(
      (d) => d.modeId === (activeModeId || '') && d.userId === (currentUser?.id ?? '')
    );
    if (existing) {
      nav(`/career/driver/${existing.id}`);
      return;
    }
    const driver = createDriver({
      modeId: activeModeId || '',
      userId: currentUser?.id || '',
      name: name.trim(),
      nickname: nickname.trim() || undefined,
      nationality,
      number: parseInt(number, 10),
      tier,
      status: 'active',
      teamId: startTeamId || undefined,
      startTeamId: startTeamId || undefined,
      role: 'driver',
      isAI: false,
      skillLevel: 80,
      backstory: backstory || undefined,
      drivingStyle,
      weakness: weakness || undefined,
      strength: strength || undefined,
    });
    nav(`/career/driver/${driver.id}`);
  };

  if (step === 'summary') {
    return (
      <div className="space-y-6">
        <PageHeader
        title="Piloto Creado"
        backTo="/career"
        action={
          <button type="button" className="btn btn-secondary h-9 w-9 shrink-0" onClick={() => nav('/')}>
            <ArrowLeft size={18} />
          </button>
        }
      />
        <div className="card p-6 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-zinc-800 mx-auto mb-4">
            {name[0]?.toUpperCase()}
          </div>
          <h2 className="text-xl font-semibold text-zinc-100">{name}</h2>
          <p className="text-zinc-400">#{number} · {nationality}</p>
          <p className="text-xs text-zinc-500 mt-2">{tier.toUpperCase()} · {drivingStyle}</p>
          <button className="btn btn-primary w-full py-3 mt-6" onClick={() => nav('/career')}>
            Ir a Modo Carrera
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={step === 'info' ? 'Nuevo Piloto' : 'Seleccionar Equipo'}
        backTo="/career"
        action={
          <button type="button" className="btn btn-secondary h-9 w-9 shrink-0" onClick={() => nav('/')}>
            <ArrowLeft size={18} />
          </button>
        }
      />

      {step === 'info' && (
        <div className="space-y-4">
          <div>
            <label className="label" htmlFor="driver-name">Nombre del Piloto</label>
            <input
              id="driver-name"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Max Verstappen"
              maxLength={60}
            />
          </div>
          <div>
            <label className="label" htmlFor="driver-nickname">Apodo <span className="normal-case tracking-normal text-zinc-600">(opcional)</span></label>
            <input
              id="driver-nickname"
              className="input"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="Mad Max"
              maxLength={30}
            />
          </div>
          <div>
            <label className="label" htmlFor="driver-number">Número</label>
            <input
              id="driver-number"
              type="number"
              min="1"
              max="99"
              className="input"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder="1"
            />
          </div>
          <div>
            <label className="label" htmlFor="driver-nationality">Nacionalidad</label>
            <select id="driver-nationality" className="input" value={nationality} onChange={(e) => setNationality(e.target.value)}>
              {NATIONALITIES.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="driver-tier">Categoría</label>
            <div className="seg mt-1">
              <button type="button" onClick={() => setTier('f1')} className={tier === 'f1' ? 'active' : ''}>F1</button>
              <button type="button" onClick={() => setTier('f2')} className={tier === 'f2' ? 'active' : ''}>F2</button>
            </div>
          </div>
          <div>
            <label className="label" htmlFor="driver-style">Estilo de Conducción</label>
            <div className="seg mt-1">
              {(['aggressive', 'consistent', 'qualifier', 'racer'] as const).map((s) => (
                <button key={s} type="button" onClick={() => setDrivingStyle(s)} className={drivingStyle === s ? 'active' : ''}>
                  {s === 'aggressive' ? 'Agresivo' : s === 'consistent' ? 'Consistente' : s === 'qualifier' ? 'Clasificación' : 'Carrera'}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label" htmlFor="driver-backstory">¿De dónde vienes? <span className="normal-case tracking-normal text-zinc-600">(historia)</span></label>
            <textarea
              id="driver-backstory"
              className="input"
              value={backstory}
              onChange={(e) => setBackstory(e.target.value)}
              placeholder="Ej: Vengo del karting nacional..."
              rows={3}
              maxLength={200}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label" htmlFor="driver-strength">Fortaleza</label>
              <input id="driver-strength" className="input" value={strength} onChange={(e) => setStrength(e.target.value)} placeholder="Ej: Frenado tardío" maxLength={100} />
            </div>
            <div>
              <label className="label" htmlFor="driver-weakness">Debilidad</label>
              <input id="driver-weakness" className="input" value={weakness} onChange={(e) => setWeakness(e.target.value)} placeholder="Ej: Gestión de neumáticos" maxLength={100} />
            </div>
          </div>
          <div className="flex justify-end">
            <button type="button" className="btn btn-primary w-auto py-3 px-6" onClick={handleCreateDriver} disabled={!name.trim() || !number.trim()}>
              Siguiente <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {step === 'team' && (
        <div className="space-y-4">
          <h2 className="section-title">Equipo Inicial</h2>
          <p className="text-sm text-zinc-500">Selecciona el equipo donde empezarás tu carrera.</p>
          <div className="space-y-3">
            {teams
              .filter((t) => t.modeId === (activeModeId || ''))
              .map((t) => (
                <div key={t.id} className="card flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-zinc-100">{t.name}</p>
                    <p className="text-xs text-zinc-500">{t.tier.toUpperCase()} · Presupuesto: {(t.currentBudget / 1000000).toFixed(0)}M</p>
                  </div>
                  <button type="button" className="btn btn-secondary px-4" onClick={() => setStartTeamId(t.id)}>
                    {startTeamId === t.id ? 'Seleccionado' : 'Empezar aquí'}
                  </button>
                </div>
              ))}
            <div className="card flex items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="truncate font-semibold text-zinc-100">Independiente / Karting</p>
                <p className="text-xs text-zinc-500">Sin equipo en la parrilla principal</p>
              </div>
              <button type="button" className="btn btn-secondary px-4" onClick={() => setStartTeamId('')}>
                {startTeamId === '' ? 'Seleccionado' : 'Empezar aquí'}
              </button>
            </div>
          </div>
          <div className="flex justify-between">
            <button type="button" className="btn btn-ghost" onClick={() => setStep('info')}><ChevronLeft size={16} /> Atrás</button>
            <button type="button" className="btn btn-primary px-6" onClick={() => setStep('summary')}>Finalizar <ArrowRight size={16} /></button>
          </div>
        </div>
      )}
    </div>
  );
}