import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Soiree, ActivityType } from '../../types';
import { useSoireeStore } from '../../store/useSoireeStore';
import { ACTIVITY_ICONS } from '../../constants';

const ACTIVITY_TYPES: { value: ActivityType; label: string }[] = [
  { value: 'jeu', label: '🎮 Jeu' },
  { value: 'film', label: '🎬 Film' },
  { value: 'musique', label: '🎵 Musique' },
  { value: 'repas', label: '🍕 Repas' },
  { value: 'sport', label: '⚽ Sport' },
  { value: 'autre', label: '✨ Autre' },
];

export default function ActivitiesTab({ soiree }: { soiree: Soiree }) {
  const [nom, setNom] = useState('');
  const [type, setType] = useState<ActivityType>('jeu');
  const [rating, setRating] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const addActivity = useSoireeStore((s) => s.addActivity);
  const updateActivity = useSoireeStore((s) => s.updateActivity);
  const removeActivity = useSoireeStore((s) => s.removeActivity);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nom.trim()) return;
    addActivity(soiree.id, { nom: nom.trim(), type, rating, notes: '' });
    setNom('');
    setRating(0);
    setShowForm(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-gray-900">Activités</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-1 text-sm text-violet-600 hover:text-violet-800 font-medium"
        >
          <Plus size={15} />
          Ajouter
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="bg-violet-50 rounded-xl p-4 space-y-3 border border-violet-100">
          <input
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            placeholder="Nom de l'activité"
            autoFocus
            className="w-full px-3 py-2 rounded-lg border border-violet-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 text-gray-900 placeholder-gray-400"
          />
          <div className="flex flex-wrap gap-1.5">
            {ACTIVITY_TYPES.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setType(t.value)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                  type === t.value
                    ? 'bg-violet-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-violet-100'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <span className="text-xs text-gray-500 mr-1">Note :</span>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(rating === star ? 0 : star)}
                className={`text-lg transition-opacity ${star <= rating ? 'opacity-100' : 'opacity-25'}`}
              >
                ⭐
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={!nom.trim()}
              className="flex-1 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Ajouter
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 text-gray-500 hover:text-gray-700 text-sm"
            >
              Annuler
            </button>
          </div>
        </form>
      )}

      {soiree.activites.length === 0 ? (
        !showForm && (
          <p className="text-sm text-gray-400 text-center py-4">
            Aucune activité pour l'instant
          </p>
        )
      ) : (
        <div className="space-y-2">
          {soiree.activites.map((a) => (
            <div
              key={a.id}
              className="flex items-center justify-between py-2.5 px-3 bg-gray-50 rounded-xl group"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span className="text-xl flex-shrink-0">{ACTIVITY_ICONS[a.type]}</span>
                <div className="min-w-0">
                  <p className="font-medium text-gray-800 text-sm truncate">{a.nom}</p>
                  {a.rating > 0 && (
                    <p className="text-xs text-gray-400">{'⭐'.repeat(a.rating)}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-0.5 ml-2 flex-shrink-0">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() =>
                      updateActivity(soiree.id, a.id, {
                        rating: a.rating === star ? 0 : star,
                      })
                    }
                    className="text-sm px-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    title={`${star} étoile${star > 1 ? 's' : ''}`}
                  >
                    {star <= a.rating ? '⭐' : '☆'}
                  </button>
                ))}
                <button
                  onClick={() => removeActivity(soiree.id, a.id)}
                  className="ml-2 text-red-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
