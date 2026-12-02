import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Trash2, MapPin, User, Clock, X, ArrowUp, Car, Bus, Target } from 'lucide-react';
import { useStore } from '../store';
import Modal from '../components/Modal';
import PageHeader from '../components/PageHeader';
import { formatDateTime } from '../utils';

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const toRad = (x: number) => (x * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function estimateMinutes(km: number, mode: 'walking' | 'car' | 'bus'): number {
  const kmh = mode === 'walking' ? 5 : mode === 'car' ? 40 : mode === 'bus' ? 25 : 5;
  return Math.round((km / kmh) * 60);
}

export default function MeetupDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const meetup = useStore((s) => s.meetups.find((m) => m.id === id));
  const group = useStore((s) => (meetup ? s.groups.find((g) => g.id === meetup.groupId) : undefined));
  const users = useStore((s) => s.users);
  const currentUser = useStore((s) => s.currentUser)!;
  const deleteMeetup = useStore((s) => s.deleteMeetup);
  const joinMeetup = useStore((s) => s.joinMeetup);
  const leaveMeetup = useStore((s) => s.leaveMeetup);
  const setMeetupLocation = useStore((s) => s.setMeetupLocation);
  const updateMeetupMemberLocation = useStore((s) => s.updateMeetupMemberLocation);
  const updateMeetupMemberTransport = useStore((s) => s.updateMeetupMemberTransport);

  const [locName, setLocName] = useState(meetup?.location?.name ?? '');
  const [locAddress, setLocAddress] = useState(meetup?.location?.address ?? '');
  const [locLat, setLocLat] = useState(meetup?.location?.lat?.toString() ?? '');
  const [locLng, setLocLng] = useState(meetup?.location?.lng?.toString() ?? '');

  const [memberLocLat, setMemberLocLat] = useState('');
  const [memberLocLng, setMemberLocLng] = useState('');
  const [memberLocName, setMemberLocName] = useState('');
  const [memberLocAddress, setMemberLocAddress] = useState('');
  const [memberTransport, setMemberTransport] = useState<'walking' | 'car' | 'bus'>('walking');

  if (!meetup || !group) return <div className="text-zinc-400">Quedada no encontrada</div>;

  const isMember = meetup.members.some((m) => m.userId === currentUser.id);
  const isAdmin = meetup.members.some((m) => m.userId === currentUser.id && m.role === 'admin');
  const currentMember = meetup.members.find((m) => m.userId === currentUser.id);

  // Calcular punto central (promedio simple de coordenadas de miembros con ubicación)
  const membersWithLocation = meetup.members.filter((m) => m.location);
  let centerLat = 0;
  let centerLng = 0;
  if (membersWithLocation.length > 0) {
    centerLat = membersWithLocation.reduce((sum, m) => sum + (m.location?.lat ?? 0), 0) / membersWithLocation.length;
    centerLng = membersWithLocation.reduce((sum, m) => sum + (m.location?.lng ?? 0), 0) / membersWithLocation.length;
  }

  const handleSaveLocation = () => {
    const lat = locLat ? parseFloat(locLat) : undefined;
    const lng = locLng ? parseFloat(locLng) : undefined;
    if (lat == null || lng == null) return;
    setMeetupLocation(meetup.id, { lat, lng, address: locAddress || undefined, name: locName || undefined });
    setLocName('');
    setLocAddress('');
    setLocLat('');
    setLocLng('');
  };

  const handleSaveMemberLocation = () => {
    if (!currentUser) return;
    const lat = memberLocLat ? parseFloat(memberLocLat) : undefined;
    const lng = memberLocLng ? parseFloat(memberLocLng) : undefined;
    if (lat == null || lng == null) return;
    updateMeetupMemberLocation(meetup.id, currentUser.id, { lat, lng, address: memberLocAddress || undefined, name: memberLocName || undefined });
    updateMeetupMemberTransport(meetup.id, currentUser.id, memberTransport);
    setMemberLocLat('');
    setMemberLocLng('');
    setMemberLocName('');
    setMemberLocAddress('');
  };

  const handleToggleJoin = () => {
    if (isMember) {
      leaveMeetup(meetup.id, currentUser.id);
    } else {
      joinMeetup(meetup.id, currentUser.id);
    }
  };

  const handleDeleteMeetup = () => {
    if (confirm('¿Eliminar quedada?')) {
      deleteMeetup(meetup.id);
      nav(`/groups/${group.id}`);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title={meetup.title}
        backTo={`/groups/${group.id}`}
        subtitle={
          <div className="space-y-1">
            {meetup.description && <p>{meetup.description}</p>}
            <div className="flex items-center gap-3 text-xs text-zinc-500">
              {meetup.date && (
                <span className="flex items-center gap-1">
                  <Clock size={12} /> {formatDateTime(meetup.date)}
                </span>
              )}
              {meetup.location && (
                <span className="flex items-center gap-1">
                  <MapPin size={12} />
                  {meetup.location.address || meetup.location.name || `(${meetup.location.lat.toFixed(4)}, ${meetup.location.lng.toFixed(4)})`}
                </span>
              )}
              <span>{meetup.members.length} {meetup.members.length === 1 ? 'miembro' : 'miembros'}</span>
            </div>
          </div>
        }
        action={
          group.ownerId === currentUser.id ? (
            <button
              type="button"
              onClick={handleDeleteMeetup}
              aria-label="Eliminar quedada"
              className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 transition hover:bg-red-500/10 hover:text-red-400 active:scale-95"
            >
              <Trash2 size={18} />
            </button>
          ) : undefined
        }
      />

      {/* Acción unirse / salir */}
      <div className="card flex items-center justify-between py-3">
        <span className="text-sm font-medium text-zinc-200">
          {isMember ? 'Estás en esta quedada' : 'No estás en esta quedada'}
        </span>
        <button
          type="button"
          onClick={handleToggleJoin}
          className={`btn ${isMember ? 'btn-ghost' : 'btn-primary'} px-4`}
        >
          {isMember ? 'Salir' : 'Unirse'}
        </button>
      </div>

      {/* Ubicación de la quedada (admin) */}
      {isAdmin && (
        <div className="card space-y-3">
          <h3 className="flex items-center gap-2 font-semibold text-zinc-200">
            <MapPin size={16} /> Ubicación de la quedada
          </h3>
          {meetup.location ? (
            <div className="space-y-2">
              <p className="text-sm text-zinc-300">
                {meetup.location.name || meetup.location.address || `(${meetup.location.lat.toFixed(4)}, ${meetup.location.lng.toFixed(4)})`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setLocName(meetup.location?.name ?? '');
                  setLocAddress(meetup.location?.address ?? '');
                  setLocLat(meetup.location?.lat?.toString() ?? '');
                  setLocLng(meetup.location?.lng?.toString() ?? '');
                }}
                className="btn btn-ghost w-full text-xs text-left"
              >
                Editar ubicación
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {}}
              className="btn btn-ghost w-full text-xs text-left"
            >
              Añadir ubicación
            </button>
          )}
          <Modal
            open={!!(locName || locAddress || locLat || locLng)}
            onClose={() => {
              setLocName('');
              setLocAddress('');
              setLocLat('');
              setLocLng('');
            }}
            title="Ubicación de la quedada"
          >
            <div className="space-y-4">
              <div>
                <label className="label" htmlFor="meetup-loc-name">Nombre del lugar</label>
                <input
                  id="meetup-loc-name"
                  className="input"
                  value={locName}
                  onChange={(e) => setLocName(e.target.value)}
                  placeholder="Parque del Retiro"
                  maxLength={60}
                />
              </div>
              <div>
                <label className="label" htmlFor="meetup-loc-address">Dirección</label>
                <input
                  id="meetup-loc-address"
                  className="input"
                  value={locAddress}
                  onChange={(e) => setLocAddress(e.target.value)}
                  placeholder="Calle del parque, 12"
                  maxLength={100}
                />
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="label" htmlFor="meetup-loc-lat">Latitud</label>
                  <input
                    id="meetup-loc-lat"
                    type="number"
                    step="any"
                    className="input"
                    value={locLat}
                    onChange={(e) => setLocLat(e.target.value)}
                    placeholder="40.4168"
                  />
                </div>
                <div className="flex-1">
                  <label className="label" htmlFor="meetup-loc-lng">Longitud</label>
                  <input
                    id="meetup-loc-lng"
                    type="number"
                    step="any"
                    className="input"
                    value={locLng}
                    onChange={(e) => setLocLng(e.target.value)}
                    placeholder="-3.7038"
                  />
                </div>
              </div>
              <button className="btn btn-primary w-full py-3" onClick={handleSaveLocation} disabled={!locLat || !locLng}>
                Guardar ubicación
              </button>
            </div>
          </Modal>
        </div>
      )}

      {/* Miembros con ubicación y punto central */}
      <div className="card space-y-3">
        <h3 className="flex items-center gap-2 font-semibold text-zinc-200">
          <Target size={16} /> Punto de encuentro central
        </h3>

        {membersWithLocation.length === 0 ? (
          <p className="py-6 text-center text-sm text-zinc-500">
            Nadie ha compartido su ubicación todavía. Comparte la tuya para calcular el punto central.
          </p>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-800/50 border border-zinc-800/40">
              <div>
                <p className="text-xs font-medium text-zinc-400 uppercase tracking-[0.12em]">Punto central</p>
                <p className="text-sm font-medium text-zinc-100">
                  ({centerLat.toFixed(4)}, {centerLng.toFixed(4)})
                </p>
              </div>
              <span className="text-xs text-zinc-500">
                {membersWithLocation.length} de {meetup.members.length} con ubicación
              </span>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                Miembros y tiempo estimado al punto central
              </p>
              {membersWithLocation.map((m) => {
                const user = users.find((u) => u.id === m.userId);
                const dist = haversineKm(m.location!.lat, m.location!.lng, centerLat, centerLng);
                const mins = estimateMinutes(dist, m.transportMode ?? 'walking');
                const modeLabel = m.transportMode === 'walking' ? 'Andando' : m.transportMode === 'car' ? 'Coche' : 'Bus';
                const modeIcon = m.transportMode === 'walking' ? <ArrowUp size={14} /> : m.transportMode === 'car' ? <Car size={14} /> : <Bus size={14} />;
                return (
                  <div key={m.userId} className="flex items-center gap-3 py-2 border-b border-zinc-800/40 last:border-0">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-700 text-[11px] font-semibold text-zinc-300 ring-1 ring-zinc-700/60">
                      {user?.avatar ? <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" /> : user?.name?.[0] ?? '?'}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-zinc-100 truncate">{user?.name ?? 'Usuario'}</p>
                      <p className="text-[10px] text-zinc-500">
                        {m.location ? (m.location.address || m.location.name || `(${m.location.lat.toFixed(4)}, ${m.location.lng.toFixed(4)})`) : '—'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      {modeIcon}
                      <span className="text-zinc-400">{modeLabel}</span>
                      <span className="font-semibold text-zinc-100">{mins} min · {dist.toFixed(1)} km</span>
                    </div>
                    {m.userId === currentUser.id && (
                      <button
                        type="button"
                        onClick={() => {
                          setMemberLocLat(m.location?.lat?.toString() ?? '');
                          setMemberLocLng(m.location?.lng?.toString() ?? '');
                          setMemberLocName(m.location?.name ?? '');
                          setMemberLocAddress(m.location?.address ?? '');
                          setMemberTransport(m.transportMode ?? 'walking');
                        }}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-zinc-500 hover:text-zinc-200 active:scale-90"
                      >
                        <X size={12} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Miembro comparte su ubicación */}
      <div className="card space-y-3">
        <h3 className="flex items-center gap-2 font-semibold text-zinc-200">
          <User size={16} /> Tu ubicación
        </h3>
        {currentMember?.location ? (
          <div className="space-y-2">
            <p className="text-sm text-zinc-300">
              {currentMember.location.name || currentMember.location.address || `(${currentMember.location.lat.toFixed(4)}, ${currentMember.location.lng.toFixed(4)})`}
            </p>
            <p className="text-xs text-zinc-500">Transporte: {currentMember.transportMode === 'walking' ? 'Andando' : currentMember.transportMode === 'car' ? 'Coche' : 'Bus'}</p>
            <button
              type="button"
              onClick={() => {
                setMemberLocLat(currentMember.location?.lat?.toString() ?? '');
                setMemberLocLng(currentMember.location?.lng?.toString() ?? '');
                setMemberLocName(currentMember.location?.name ?? '');
                setMemberLocAddress(currentMember.location?.address ?? '');
                setMemberTransport(currentMember.transportMode ?? 'walking');
              }}
              className="btn btn-ghost w-full text-xs text-left"
            >
              Actualizar ubicación
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-zinc-400">
              Comparte tu ubicación para aparecer en el punto central y que los demás sepan cuánto tardas en llegar.
            </p>
            <div className="space-y-3">
              <div>
                <label className="label" htmlFor="member-loc-name">Nombre del lugar</label>
                <input
                  id="member-loc-name"
                  className="input"
                  value={memberLocName}
                  onChange={(e) => setMemberLocName(e.target.value)}
                  placeholder="Mi casa"
                  maxLength={60}
                />
              </div>
              <div>
                <label className="label" htmlFor="member-loc-address">Dirección</label>
                <input
                  id="member-loc-address"
                  className="input"
                  value={memberLocAddress}
                  onChange={(e) => setMemberLocAddress(e.target.value)}
                  placeholder="Calle Mayor, 1"
                  maxLength={100}
                />
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="label" htmlFor="member-loc-lat">Latitud</label>
                  <input
                    id="member-loc-lat"
                    type="number"
                    step="any"
                    className="input"
                    value={memberLocLat}
                    onChange={(e) => setMemberLocLat(e.target.value)}
                    placeholder="40.4168"
                  />
                </div>
                <div className="flex-1">
                  <label className="label" htmlFor="member-loc-lng">Longitud</label>
                  <input
                    id="member-loc-lng"
                    type="number"
                    step="any"
                    className="input"
                    value={memberLocLng}
                    onChange={(e) => setMemberLocLng(e.target.value)}
                    placeholder="-3.7038"
                  />
                </div>
              </div>
              <div>
                <label className="label">Tu transporte</label>
                <div className="seg mt-1">
                  {(['walking', 'car', 'bus'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setMemberTransport(mode)}
                      className={memberTransport === mode ? 'active' : ''}
                    >
                      {mode === 'walking' ? 'Andando' : mode === 'car' ? 'Coche' : 'Bus'}
                    </button>
                  ))}
                </div>
              </div>
              <button className="btn btn-primary w-full py-3" onClick={handleSaveMemberLocation} disabled={!memberLocLat || !memberLocLng}>
                Compartir ubicación
              </button>
            </div>
          </div>
        )}
        <Modal
          open={!!(memberLocLat || memberLocLng || memberLocName || memberLocAddress)}
          onClose={() => {
            setMemberLocLat('');
            setMemberLocLng('');
            setMemberLocName('');
            setMemberLocAddress('');
          }}
          title="Tu ubicación"
        >
          <div className="space-y-4">
            <div>
              <label className="label" htmlFor="modal-member-loc-name">Nombre del lugar</label>
              <input
                id="modal-member-loc-name"
                className="input"
                value={memberLocName}
                onChange={(e) => setMemberLocName(e.target.value)}
                placeholder="Mi casa"
                maxLength={60}
              />
            </div>
            <div>
              <label className="label" htmlFor="modal-member-loc-address">Dirección</label>
              <input
                id="modal-member-loc-address"
                className="input"
                value={memberLocAddress}
                onChange={(e) => setMemberLocAddress(e.target.value)}
                placeholder="Calle Mayor, 1"
                maxLength={100}
              />
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="label" htmlFor="modal-member-loc-lat">Latitud</label>
                <input
                  id="modal-member-loc-lat"
                  type="number"
                  step="any"
                  className="input"
                  value={memberLocLat}
                  onChange={(e) => setMemberLocLat(e.target.value)}
                  placeholder="40.4168"
                />
              </div>
              <div className="flex-1">
                <label className="label" htmlFor="modal-member-loc-lng">Longitud</label>
                <input
                  id="modal-member-loc-lng"
                  type="number"
                  step="any"
                  className="input"
                  value={memberLocLng}
                  onChange={(e) => setMemberLocLng(e.target.value)}
                  placeholder="-3.7038"
                />
              </div>
            </div>
            <div>
              <label className="label">Tu transporte</label>
              <div className="seg mt-1">
                {(['walking', 'car', 'bus'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setMemberTransport(mode)}
                    className={memberTransport === mode ? 'active' : ''}
                  >
                    {mode === 'walking' ? 'Andando' : mode === 'car' ? 'Coche' : 'Bus'}
                  </button>
                ))}
              </div>
            </div>
            <button className="btn btn-primary w-full py-3" onClick={handleSaveMemberLocation} disabled={!memberLocLat || !memberLocLng}>
              Compartir ubicación
            </button>
          </div>
        </Modal>
      </div>

      {/* Lista de miembros */}
      <div className="card space-y-3">
        <h3 className="font-semibold text-zinc-200">Miembros</h3>
        <div className="space-y-2">
          {meetup.members.map((m) => {
            const user = users.find((u) => u.id === m.userId);
            const hasLoc = !!m.location;
            return (
              <div key={m.userId} className="flex items-center justify-between gap-3 py-2 border-b border-zinc-800/40 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-700 font-semibold text-zinc-200">
                    {user?.name?.[0]?.toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-zinc-100">{user?.name ?? 'Usuario'}</p>
                    <p className="text-[10px] text-zinc-500">{m.role === 'admin' ? 'Admin' : 'Miembro'}{m.userId === currentUser.id ? ' · Tú' : ''}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {hasLoc ? (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-700 text-[10px] text-zinc-300">
                      <MapPin size={10} />
                    </span>
                  ) : (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-800/50 text-[10px] text-zinc-500">
                      —
                    </span>
                  )}
                  {m.userId === currentUser.id && !isAdmin ? (
                    <button
                      type="button"
                      onClick={() => leaveMeetup(meetup.id, currentUser.id)}
                      className="flex h-6 w-6 items-center justify-center rounded-full text-zinc-500 hover:text-red-400 active:scale-90"
                    >
                      <X size={12} />
                    </button>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
