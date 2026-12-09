import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCareerStore } from '../career/store';
import { RefreshCw, ArrowLeft, Handshake, ArrowRightLeft } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';

export default function CareerMarket() {
  const drivers = useCareerStore((s) => s.drivers);
  const teams = useCareerStore((s) => s.teams);
  const contracts = useCareerStore((s) => s.contracts);
  const signFreeAgent = useCareerStore((s) => s.signFreeAgent);
  const transferDriver = useCareerStore((s) => s.transferDriver);
  const nav = useNavigate();

  const freeAgents = drivers.filter((d: any) => d.status === 'free_agent' || (d.isAI && !d.teamId));
  const [tab, setTab] = useState<'market' | 'contracts'>('market');
  const [transferOpen, setTransferOpen] = useState(false);
  const [transferContractId, setTransferContractId] = useState<string | null>(null);

  const transferContract = contracts.find((c: any) => c.id === transferContractId) || null;

  const vacantTeams = (modeId: string) =>
    teams
      .filter((t: any) => t.modeId === modeId)
      .filter((t: any) => !t.driver1Id || !t.driver2Id)
      .filter((t: any) => t.id !== transferContract?.teamId);

  const handleSign = (driver: any) => {
    const modeTeams = teams.filter((t: any) => t.modeId === driver.modeId);
    const target = modeTeams
      .filter((t: any) => !t.driver1Id || !t.driver2Id)
      .sort((a: any, b: any) => b.currentBudget - a.currentBudget)[0];
    if (!target) return;
    const salary = Math.min(Math.round((driver.skillLevel ?? 80) * 100000), target.currentBudget);
    signFreeAgent(target.id, driver.id, '', salary);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Mercado de Fichajes"
        backTo="/career"
        subtitle="Gestiona contratos y traspasos de pilotos"
        action={
          <div className="flex gap-2">
            <button type="button" className="btn btn-secondary h-9 w-9 shrink-0" onClick={() => nav('/')}>
              <ArrowLeft size={18} />
            </button>
            <button type="button" className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 hover:bg-zinc-800/60">
              <RefreshCw size={18} />
            </button>
          </div>
        }
      />

      <div className="seg" role="tablist">
        {(['market', 'contracts'] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={tab === t ? 'active' : ''}
          >
            {t === 'market' ? 'Mercado' : 'Contratos'}
          </button>
        ))}
      </div>

      {tab === 'market' && (
        <div className="space-y-4">
          <h2 className="section-title">Agentes Libres</h2>
          {freeAgents.length === 0 && (
            <p className="py-8 text-center text-sm text-zinc-500">No hay pilotos disponibles en el mercado.</p>
          )}
          <div className="space-y-3">
            {freeAgents.map((d: any) => (
              <div key={d.id} className="card flex items-center justify-between gap-3 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-700 font-semibold text-zinc-200">
                    {d.name[0]?.toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-zinc-100">{d.name}</p>
                    <p className="text-xs text-zinc-500">#{d.number} · {d.tier.toUpperCase()} · {d.nationality}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-amber-400 font-medium">Disponible</span>
                  <button type="button" className="btn btn-primary px-3 py-1.5 text-xs" onClick={() => handleSign(d)}>
                    <Handshake size={14} /> Fichar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'contracts' && (
        <div className="space-y-4">
          <h2 className="section-title">Contratos Activos</h2>
          {contracts.length === 0 && (
            <p className="py-8 text-center text-sm text-zinc-500">No hay contratos firmados.</p>
          )}
          <div className="space-y-3">
            {contracts.map((c: any) => {
              const driver = drivers.find((d: any) => d.id === c.driverId);
              const team = teams.find((t: any) => t.id === c.teamId);
              return (
                <div key={c.id} className="card flex items-center justify-between gap-3 py-3 border-b border-zinc-800/40 last:border-0">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-700 font-semibold text-zinc-200">
                      {driver?.name[0]?.toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-zinc-100">{driver?.name ?? 'Desconocido'}</p>
                      <p className="text-xs text-zinc-500">{team?.name ?? 'Sin equipo'} · ${c.salary.toLocaleString('es-ES')}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span>{c.status}</span>
                    <button
                      type="button"
                      className="btn btn-secondary px-3 py-1.5 text-xs"
                      onClick={() => {
                        setTransferContractId(c.id);
                        setTransferOpen(true);
                      }}
                    >
                      <ArrowRightLeft size={14} /> Traspasar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <Modal open={transferOpen} onClose={() => setTransferOpen(false)} title="Traspasar Piloto">
        {transferContract && (
          <div className="space-y-4">
            <p className="text-sm text-zinc-400">
              Traspasar a <span className="text-zinc-100 font-semibold">{transferContract ? drivers.find((d: any) => d.id === transferContract.driverId)?.name : ''}</span> del equipo{' '}
              {teams.find((t: any) => t.id === transferContract.teamId)?.name}.
            </p>
            {vacantTeams(transferContract.modeId).length === 0 && (
              <p className="text-sm text-zinc-500">No hay plazas vacantes en el mercado para traspasar.</p>
            )}
            <div className="space-y-2">
              {vacantTeams(transferContract.modeId).map((t: any) => (
                <button
                  key={t.id}
                  type="button"
                  className="card flex w-full items-center justify-between gap-3 p-4 text-left"
                  onClick={() => {
                    transferDriver(transferContract.driverId, transferContract.teamId, t.id, transferContract.seasonId);
                    setTransferOpen(false);
                  }}
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-zinc-100">{t.name}</p>
                    <p className="text-xs text-zinc-500">Presupuesto: ${t.currentBudget.toLocaleString('es-ES')}</p>
                  </div>
                  <ArrowRightLeft size={16} className="shrink-0 text-zinc-500" />
                </button>
              ))}
            </div>
            <div className="flex justify-end">
              <button type="button" className="btn btn-secondary w-auto py-3 px-6" onClick={() => setTransferOpen(false)}>
                Cancelar
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}