import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { useCareerStore } from '../career/store';
import { ChevronRight, Trophy } from 'lucide-react';
import PageHeader from '../components/PageHeader';

export default function CareerDriver() {
  const { id } = useParams();
  const nav = useNavigate();
  const driver = useCareerStore((s) => s.drivers.find((d: any) => d.id === id));
  const teams = useCareerStore((s) => s.teams);
  const currentUser = useStore((s) => s.currentUser);

  if (!driver) {
    return <div className="py-10 text-center text-sm text-zinc-500">Piloto no encontrado.</div>;
  }

  const team = driver.teamId ? teams.find((t: any) => t.id === driver.teamId) : undefined;

  return (
    <div className="space-y-6">
      <PageHeader
        title={driver.name}
        backTo="/career"
        subtitle={driver.nickname ? `"${driver.nickname}"` : undefined}
        action={
          driver.userId === currentUser?.id ? (
            <button type="button" className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 hover:bg-zinc-800/60">
              <ChevronRight size={18} />
            </button>
          ) : undefined
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card space-y-4">
          <div className="flex flex-col items-center">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-zinc-800 mx-auto mb-3">
              {driver.name[0]?.toUpperCase()}
            </div>
            <h2 className="text-xl font-semibold text-zinc-100">{driver.name}</h2>
            {driver.nickname && <p className="text-zinc-400 italic">"{driver.nickname}"</p>}
            <div className="flex items-center gap-2 mt-2 text-xs text-zinc-500">
              <span>#{driver.number}</span>
              <span>·</span>
              <span>{driver.nationality}</span>
            </div>
          </div>

          <div className="space-y-3 border-t border-zinc-800/50 pt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-500">Categoría</span>
              <span className="font-medium text-zinc-100">{driver.tier.toUpperCase()}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-500">Estado</span>
              <span className={`font-medium ${driver.status === 'active' ? 'text-green-400' : driver.status === 'free_agent' ? 'text-amber-400' : 'text-zinc-500'}`}>
                {driver.status === 'active' ? 'Activo' : driver.status === 'free_agent' ? 'Agente Libre' : 'Retirado'}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-500">Rol</span>
              <span className="font-medium text-zinc-100">{driver.role === 'driver' ? 'Titular' : driver.role === 'reserve' ? 'Reserva' : 'Probador'}</span>
            </div>
            {team && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-500">Equipo</span>
                <span className="font-medium text-zinc-100 truncate max-w-[120px]">{team.name}</span>
              </div>
            )}
          </div>

          <div className="border-t border-zinc-800/50 pt-4">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500 mb-3">Perfil</h3>
            {driver.strength && (
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-zinc-500">Fortaleza</span>
                <span className="text-zinc-200">{driver.strength}</span>
              </div>
            )}
            {driver.weakness && (
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-zinc-500">Debilidad</span>
                <span className="text-zinc-200">{driver.weakness}</span>
              </div>
            )}
            {driver.backstory && (
              <div className="text-sm text-zinc-400 leading-relaxed">
                {driver.backstory}
              </div>
            )}
          </div>
        </div>

        <div className="card space-y-4">
          <h3 className="flex items-center gap-2 font-semibold text-zinc-200">
            <Trophy size={16} /> Estadísticas
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 rounded-xl bg-zinc-800/50">
              <p className="text-[10px] text-zinc-500 uppercase">Carreras</p>
              <p className="text-2xl font-mono text-zinc-100">0</p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-800/50">
              <p className="text-[10px] text-zinc-500 uppercase">Victorias</p>
              <p className="text-2xl font-mono text-zinc-100">0</p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-800/50">
              <p className="text-[10px] text-zinc-500 uppercase">Podios</p>
              <p className="text-2xl font-mono text-zinc-100">0</p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-800/50">
              <p className="text-[10px] text-zinc-500 uppercase">Puntos</p>
              <p className="text-2xl font-mono text-zinc-100">0</p>
            </div>
          </div>

          <div className="border-t border-zinc-800/50 pt-4">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500 mb-3">Contrato</h3>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-zinc-500">Sueldo</span>
              <span className="font-medium text-zinc-100">— €</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-500">Vence</span>
              <span className="text-zinc-400">Sin contrato</span>
            </div>
          </div>

          <div className="flex justify-end">
            <button type="button" className="btn btn-primary px-6 py-2" onClick={() => nav('/career')}>
              Volver
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}