import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Soiree } from '../../types';
import { useSoireeStore } from '../../store/useSoireeStore';
import { FRIEND_COLORS } from '../../constants';

export default function ParticipantsTab({ soiree }: { soiree: Soiree }) {
  const [nom, setNom] = useState('');
  const [colorIndex, setColorIndex] = useState(soiree.participants.length % FRIEND_COLORS.length);
  const addParticipant = useSoireeStore((s) => s.addParticipant);
  const removeParticipant = useSoireeStore((s) => s.removeParticipant);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nom.trim()) return;
    addParticipant(soiree.id, {
      name: nom.trim(),
      color: FRIEND_COLORS[colorIndex % FRIEND_COLORS.length],
    });
    setNom('');
    setColorIndex((ci) => (ci + 1) % FRIEND_COLORS.length);
  };

  return (
    <div className="space-y-4">
      <h2 className="font-semibold text-gray-900">Participants</h2>

      {soiree.participants.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-4">
          Aucun participant pour l'instant
        </p>
      ) : (
        <div className="space-y-2">
          {soiree.participants.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between py-2.5 px-3 bg-gray-50 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ backgroundColor: p.color }}
                >
                  {p.name[0].toUpperCase()}
                </div>
                <span className="font-medium text-gray-800">{p.name}</span>
              </div>
              <button
                onClick={() => removeParticipant(soiree.id, p.id)}
                className="text-red-400 hover:text-red-600 transition-colors p-1"
                title="Retirer"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleAdd} className="flex gap-2">
        <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-xl px-3 border border-gray-200 focus-within:ring-2 focus-within:ring-violet-300">
          <button
            type="button"
            className="w-6 h-6 rounded-full flex-shrink-0 ring-2 ring-offset-1 ring-violet-300"
            style={{ backgroundColor: FRIEND_COLORS[colorIndex % FRIEND_COLORS.length] }}
            onClick={() => setColorIndex((ci) => (ci + 1) % FRIEND_COLORS.length)}
            title="Changer de couleur"
          />
          <input
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            placeholder="Nom de l'ami"
            className="flex-1 py-2.5 bg-transparent text-sm focus:outline-none text-gray-800 placeholder-gray-400"
          />
        </div>
        <button
          type="submit"
          disabled={!nom.trim()}
          className="bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center gap-1.5"
        >
          <Plus size={15} />
          Ajouter
        </button>
      </form>
    </div>
  );
}
