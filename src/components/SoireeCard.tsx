import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, ChevronRight } from 'lucide-react';
import { Soiree } from '../types';
import { format, isFuture } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function SoireeCard({ soiree }: { soiree: Soiree }) {
  const isUpcoming = isFuture(new Date(soiree.date));
  const totalDepenses = soiree.depenses.reduce((sum, d) => sum + d.montant, 0);

  return (
    <Link
      to={`/soiree/${soiree.id}`}
      className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all group border border-transparent hover:border-violet-100"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="text-3xl">{soiree.emoji}</div>
        <div className="flex items-center gap-2">
          {isUpcoming && (
            <span className="bg-violet-100 text-violet-700 text-xs px-2 py-0.5 rounded-full font-medium">
              À venir
            </span>
          )}
          <ChevronRight
            size={16}
            className="text-gray-300 group-hover:text-violet-500 transition-colors"
          />
        </div>
      </div>

      <h3 className="font-semibold text-gray-900 text-lg mb-2">{soiree.titre}</h3>

      <div className="space-y-1.5 text-sm text-gray-500">
        <div className="flex items-center gap-1.5">
          <Calendar size={13} />
          {format(new Date(soiree.date), 'EEEE d MMMM yyyy', { locale: fr })}
        </div>
        {soiree.lieu && (
          <div className="flex items-center gap-1.5">
            <MapPin size={13} />
            {soiree.lieu}
          </div>
        )}
        <div className="flex items-center gap-1.5">
          <Users size={13} />
          {soiree.participants.length === 0
            ? 'Aucun participant'
            : `${soiree.participants.length} participant${soiree.participants.length > 1 ? 's' : ''}`}
        </div>
      </div>

      {soiree.participants.length > 0 && (
        <div className="flex mt-3 -space-x-2">
          {soiree.participants.slice(0, 5).map((p) => (
            <div
              key={p.id}
              className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
              style={{ backgroundColor: p.color }}
              title={p.name}
            >
              {p.name[0].toUpperCase()}
            </div>
          ))}
          {soiree.participants.length > 5 && (
            <div className="w-7 h-7 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
              +{soiree.participants.length - 5}
            </div>
          )}
        </div>
      )}

      {totalDepenses > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-sm">
          <span className="text-gray-400">Total dépenses</span>
          <span className="font-semibold text-gray-700">{totalDepenses.toFixed(2)} €</span>
        </div>
      )}
    </Link>
  );
}
