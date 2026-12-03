import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCareerStore } from '../career/store';
import { Newspaper, ArrowLeft } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';

const NEWS_TYPES = [
  { id: 'transfer', label: 'Traslado', color: 'text-blue-400' },
  { id: 'race', label: 'Carrera', color: 'text-green-400' },
  { id: 'rivalry', label: 'Rivalidad', color: 'text-red-400' },
  { id: 'contract', label: 'Contrato', color: 'text-amber-400' },
  { id: 'general', label: 'General', color: 'text-zinc-400' },
] as const;

export default function CareerNews() {
  const news = useCareerStore((s) => s.news);
  const drivers = useCareerStore((s) => s.drivers);
  const activeModeId = useCareerStore((s) => s.activeModeId);
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [type, setType] = useState<'transfer' | 'race' | 'rivalry' | 'contract' | 'general'>('general');

  const seasons = useCareerStore((s) => s.seasons);
  const activeSeason = seasons.find((s: any) => s.isActive);

  const handleAddNews = () => {
    if (!title.trim() || !body.trim()) return;
    useCareerStore.getState().addNews({
      modeId: activeModeId || '',
      title: title.trim(),
      body: body.trim(),
      type,
      seasonId: activeSeason?.id || '',
    });
    setOpen(false);
    setTitle('');
    setBody('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Prensa y Redes"
        backTo="/career"
        subtitle="Noticias internas del mundo de la carrera"
        action={
          <div className="flex gap-2">
            <button type="button" className="btn btn-secondary h-9 w-9 shrink-0" onClick={() => nav('/')}>
              <ArrowLeft size={18} />
            </button>
            <button type="button" className="btn btn-primary px-4" onClick={() => setOpen(true)}>
              <Newspaper size={16} /> Nueva Noticia
            </button>
          </div>
        }
      />

      {news.length === 0 && (
        <div className="card py-12 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-zinc-800 mx-auto mb-4">
            <Newspaper size={28} />
          </div>
          <p className="text-sm text-zinc-500">No hay noticias aún.</p>
        </div>
      )}

      {news.length > 0 && (
        <div className="space-y-3">
          {news.map((n: any) => {
            const typeInfo = NEWS_TYPES.find((t) => t.id === n.type);
            const driver = drivers.find((d: any) => d.id === n.relatedDriverId);
            return (
              <div key={n.id} className="card flex items-center justify-between gap-3 py-3 border-l-2 border-zinc-800/50">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-semibold uppercase tracking-[0.1em] ${typeInfo?.color}`}>
                      {typeInfo?.label}
                    </span>
                    {driver && <span className="text-xs text-zinc-500">· {driver.name}</span>}
                  </div>
                  <p className="text-sm text-zinc-100 truncate max-w-[400px]">{n.title}</p>
                  <p className="text-xs text-zinc-500 line-clamp-2 mt-1">{n.body}</p>
                  <p className="text-[10px] text-zinc-600 mt-2">{new Date(n.createdAt).toLocaleDateString('es-ES')}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Nueva Noticia">
        <div className="space-y-4">
          <div>
            <label className="label" htmlFor="news-title">Título</label>
            <input
              id="news-title"
              className="input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej: Verstappen renueva con Red Bull"
              maxLength={100}
            />
          </div>
          <div>
            <label className="label" htmlFor="news-body">Contenido</label>
            <textarea
              id="news-body"
              className="input"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Escribe la noticia..."
              rows={4}
              maxLength={500}
            />
          </div>
          <div>
            <label className="label">Tipo</label>
            <div className="seg mt-1">
              {NEWS_TYPES.map((t) => (
                <button key={t.id} type="button" onClick={() => setType(t.id)} className={type === t.id ? 'active' : ''}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end">
            <button type="button" className="btn btn-primary w-auto py-3 px-6" onClick={handleAddNews} disabled={!title.trim() || !body.trim()}>
              Publicar
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}