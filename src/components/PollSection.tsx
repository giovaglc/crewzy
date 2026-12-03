import { useState } from 'react';
import { Plus, Vote, X } from 'lucide-react';
import { useStore } from '../store';
import Modal from './Modal';

export default function PollSection({ groupId }: { groupId: string }) {
  const polls = useStore((s) => s.polls).filter((p) => p.groupId === groupId);
  const createPoll = useStore((s) => s.createPoll);
  const votePoll = useStore((s) => s.votePoll);
  const closePoll = useStore((s) => s.closePoll);
  const currentUser = useStore((s) => s.currentUser);

  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);

  const handleCreate = () => {
    const opts = options.map((o) => o.trim()).filter(Boolean);
    if (!question.trim() || opts.length < 2) return;
    createPoll(groupId, question.trim(), opts);
    setOpen(false);
    setQuestion('');
    setOptions(['', '']);
  };

  const handleVote = (pollId: string, optionId: string) => {
    if (!currentUser) return;
    votePoll(pollId, currentUser.id, optionId);
  };

  const sorted = [...polls].sort((a, b) => b.createdAt - a.createdAt);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="section-title">Encuestas</h2>
        <button type="button" className="btn btn-secondary px-3 py-1.5 text-xs" onClick={() => setOpen(true)}>
          <Plus size={14} /> Nueva
        </button>
      </div>

      {sorted.length === 0 && (
        <p className="py-8 text-center text-sm text-zinc-500">No hay encuestas en este grupo.</p>
      )}

      <div className="space-y-3">
        {sorted.map((p) => {
          const totalVotes = p.options.reduce((sum, o) => sum + (o.voterIds?.length ?? 0), 0);
          const winner = p.status === 'open'
            ? p.options.reduce((best, o) => (o.voterIds?.length ?? 0) > (best.voterIds?.length ?? 0) ? o : best, p.options[0])
            : undefined;
          return (
            <div key={p.id} className="card p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold text-zinc-100 leading-snug">{p.question}</p>
                <span className={`chip ${p.status === 'open' ? 'chip-open' : 'chip-cancelled'}`}>
                  {p.status === 'open' ? 'Abierta' : 'Cerrada'}
                </span>
              </div>

              <div className="space-y-2">
                {p.options.map((o) => {
                  const votes = o.voterIds?.length ?? 0;
                  const voted = currentUser ? o.voterIds?.includes(currentUser.id) ?? false : false;
                  const isWinner = p.status === 'open' && winner?.id === o.id;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      disabled={p.status !== 'open'}
                      onClick={() => handleVote(p.id, o.id)}
                      className={`w-full flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition ${
                        voted
                          ? 'border-amber-400/50 bg-amber-400/10 text-zinc-100'
                          : 'border-zinc-800/60 bg-zinc-900/40 text-zinc-200 hover:border-zinc-700'
                      } ${p.status !== 'open' ? 'cursor-default opacity-70' : ''}`}
                    >
                      <span className="flex items-center gap-2 text-sm font-medium">
                        <Vote size={14} className={voted ? 'text-amber-400' : 'text-zinc-500'} />
                        {o.label}
                        {isWinner && <span className="text-[10px] px-2 py-0.5 rounded bg-amber-400/15 text-amber-400">Favorita</span>}
                      </span>
                      <span className="text-xs text-zinc-500">{votes} voto(s)</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-1">
                <p className="text-[10px] text-zinc-600">
                  {totalVotes} votos · Creada {new Date(p.createdAt).toLocaleDateString('es-ES')}
                  {p.closesAt ? ` · Cierra ${new Date(p.closesAt).toLocaleDateString('es-ES')}` : ''}
                </p>
                {p.createdBy === currentUser?.id && p.status === 'open' && (
                  <button type="button" className="btn btn-secondary px-3 py-1.5 text-xs" onClick={() => closePoll(p.id)}>
                    <X size={14} /> Cerrar
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Nueva Encuesta">
        <div className="space-y-4">
          <div>
            <label className="label" htmlFor="poll-question">Pregunta</label>
            <input
              id="poll-question"
              className="input"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="¿Quién va a ganar el próximo GP?"
              maxLength={140}
            />
          </div>
          <div className="space-y-2">
            <label className="label">Opciones</label>
            {options.map((o, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  className="input"
                  value={o}
                  onChange={(e) => {
                    const next = [...options];
                    next[idx] = e.target.value;
                    setOptions(next);
                  }}
                  placeholder={`Opción ${idx + 1}`}
                  maxLength={60}
                />
                {options.length > 2 && (
                  <button
                    type="button"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-500 hover:bg-zinc-800/60"
                    onClick={() => setOptions(options.filter((_, i) => i !== idx))}
                    aria-label="Eliminar opción"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            ))}
            {options.length < 4 && (
              <button type="button" className="btn btn-secondary w-auto px-3 py-1.5 text-xs" onClick={() => setOptions([...options, ''])}>
                <Plus size={14} /> Añadir opción
              </button>
            )}
          </div>
          <div className="flex justify-end">
            <button type="button" className="btn btn-primary w-auto py-3 px-6" onClick={handleCreate} disabled={!question.trim() || options.filter((o) => o.trim()).length < 2}>
              Crear Encuesta
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
