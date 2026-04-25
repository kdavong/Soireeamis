import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Calendar, Users, Music2, TrendingUp } from 'lucide-react';
import { useSoireeStore } from '../store/useSoireeStore';
import SoireeCard from '../components/SoireeCard';
import { isFuture, isPast } from 'date-fns';

type Filter = 'toutes' | 'a-venir' | 'passees';

export default function HomePage() {
  const [filter, setFilter] = useState<Filter>('toutes');
  const soirees = useSoireeStore((s) => s.soirees);

  const filtered = soirees
    .filter((s) => {
      if (filter === 'a-venir') return isFuture(new Date(s.date));
      if (filter === 'passees') return isPast(new Date(s.date));
      return true;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const totalFriends = new Set(
    soirees.flatMap((s) => s.participants.map((p) => p.name.toLowerCase())),
  ).size;
  const totalActivities = soirees.reduce((sum, s) => sum + s.activites.length, 0);
  const totalDepenses = soirees.reduce(
    (sum, s) => sum + s.depenses.reduce((d, e) => d + e.montant, 0),
    0,
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Calendar size={20} />} label="Soirées" value={soirees.length} color="violet" />
        <StatCard icon={<Users size={20} />} label="Amis" value={totalFriends} color="pink" />
        <StatCard icon={<Music2 size={20} />} label="Activités" value={totalActivities} color="indigo" />
        <StatCard
          icon={<TrendingUp size={20} />}
          label="Dépenses"
          value={`${totalDepenses.toFixed(0)}€`}
          color="emerald"
        />
      </div>

      <div className="flex gap-2">
        {(['toutes', 'a-venir', 'passees'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              filter === f
                ? 'bg-violet-600 text-white'
                : 'bg-white text-gray-600 hover:bg-violet-50'
            }`}
          >
            {f === 'toutes' ? 'Toutes' : f === 'a-venir' ? 'À venir' : 'Passées'}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Aucune soirée pour l'instant</h2>
          <p className="text-gray-500 mb-6">Créez votre première soirée entre amis !</p>
          <Link
            to="/soiree/nouvelle"
            className="inline-flex items-center gap-2 bg-violet-600 text-white px-6 py-3 rounded-full font-medium hover:bg-violet-700 transition-colors"
          >
            <Plus size={18} />
            Créer une soirée
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((soiree) => (
            <SoireeCard key={soiree.id} soiree={soiree} />
          ))}
        </div>
      )}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color: string;
}) {
  const colors: Record<string, string> = {
    violet: 'bg-violet-100 text-violet-700',
    pink: 'bg-pink-100 text-pink-700',
    indigo: 'bg-indigo-100 text-indigo-700',
    emerald: 'bg-emerald-100 text-emerald-700',
  };

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 ${colors[color]}`}>
        {icon}
      </div>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
      <div className="text-xs text-gray-500 mt-0.5">{label}</div>
    </div>
  );
}
