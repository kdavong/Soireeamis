import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Trash2, Calendar, MapPin } from 'lucide-react';
import { useSoireeStore } from '../store/useSoireeStore';
import { Soiree } from '../types';
import { ACTIVITY_ICONS } from '../constants';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import ParticipantsTab from '../components/tabs/ParticipantsTab';
import ActivitiesTab from '../components/tabs/ActivitiesTab';
import ExpensesTab from '../components/tabs/ExpensesTab';
import NotesTab from '../components/tabs/NotesTab';

type Tab = 'resume' | 'participants' | 'activites' | 'depenses' | 'notes';

export default function SoireePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('resume');
  const soirees = useSoireeStore((s) => s.soirees);
  const deleteSoiree = useSoireeStore((s) => s.deleteSoiree);

  const soiree = soirees.find((s) => s.id === id);

  if (!soiree) {
    return (
      <div className="text-center py-16">
        <div className="text-4xl mb-4">😕</div>
        <p className="text-gray-600 mb-2">Soirée introuvable</p>
        <Link to="/" className="text-violet-600 underline">
          Retour à l'accueil
        </Link>
      </div>
    );
  }

  const handleDelete = () => {
    if (confirm(`Supprimer "${soiree.titre}" ?`)) {
      deleteSoiree(soiree.id);
      navigate('/');
    }
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: 'resume', label: 'Résumé' },
    { id: 'participants', label: `Amis (${soiree.participants.length})` },
    { id: 'activites', label: `Activités (${soiree.activites.length})` },
    { id: 'depenses', label: `Dépenses (${soiree.depenses.length})` },
    { id: 'notes', label: 'Notes' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-500 hover:text-gray-700 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <button
          onClick={handleDelete}
          className="text-red-400 hover:text-red-600 transition-colors p-2"
          title="Supprimer la soirée"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
        <div className="text-5xl mb-3">{soiree.emoji}</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{soiree.titre}</h1>
        <div className="space-y-1.5 text-sm text-gray-500">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-violet-400" />
            {format(new Date(soiree.date), "EEEE d MMMM yyyy 'à' HH'h'mm", { locale: fr })}
          </div>
          {soiree.lieu && (
            <div className="flex items-center gap-1.5">
              <MapPin size={14} className="text-violet-400" />
              {soiree.lieu}
            </div>
          )}
        </div>
      </div>

      <div className="flex overflow-x-auto gap-1.5 mb-4 pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-violet-600 text-white'
                : 'bg-white text-gray-600 hover:bg-violet-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-sm">
        {activeTab === 'resume' && (
          <ResumeTab soiree={soiree} onTabChange={setActiveTab} />
        )}
        {activeTab === 'participants' && <ParticipantsTab soiree={soiree} />}
        {activeTab === 'activites' && <ActivitiesTab soiree={soiree} />}
        {activeTab === 'depenses' && <ExpensesTab soiree={soiree} />}
        {activeTab === 'notes' && <NotesTab soiree={soiree} />}
      </div>
    </div>
  );
}

function ResumeTab({
  soiree,
  onTabChange,
}: {
  soiree: Soiree;
  onTabChange: (tab: Tab) => void;
}) {
  const totalDepenses = soiree.depenses.reduce((sum, d) => sum + d.montant, 0);
  const ratedActivities = soiree.activites.filter((a) => a.rating > 0);
  const avgRating =
    ratedActivities.length > 0
      ? ratedActivities.reduce((sum, a) => sum + a.rating, 0) / ratedActivities.length
      : 0;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-3">
        <MiniStat
          value={soiree.participants.length}
          label="Participants"
          onClick={() => onTabChange('participants')}
        />
        <MiniStat
          value={soiree.activites.length}
          label="Activités"
          onClick={() => onTabChange('activites')}
        />
        <MiniStat
          value={`${totalDepenses.toFixed(0)}€`}
          label="Dépenses"
          onClick={() => onTabChange('depenses')}
        />
      </div>

      {avgRating > 0 && (
        <div className="flex items-center gap-2 text-sm bg-yellow-50 rounded-xl px-4 py-2.5">
          <span className="text-gray-600">Note moyenne :</span>
          <span className="font-semibold text-yellow-600">{avgRating.toFixed(1)}/5</span>
          <span>{'⭐'.repeat(Math.round(avgRating))}</span>
        </div>
      )}

      {soiree.participants.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Participants</h3>
          <div className="flex flex-wrap gap-2">
            {soiree.participants.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full text-sm text-white font-medium"
                style={{ backgroundColor: p.color }}
              >
                {p.name}
              </div>
            ))}
          </div>
        </div>
      )}

      {soiree.activites.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Activités</h3>
          <div className="space-y-1.5">
            {soiree.activites.map((a) => (
              <div key={a.id} className="flex items-center justify-between text-sm py-1">
                <span className="text-gray-700">
                  {ACTIVITY_ICONS[a.type]} {a.nom}
                </span>
                {a.rating > 0 && <span className="text-xs">{'⭐'.repeat(a.rating)}</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      {soiree.notes && (
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Notes</h3>
          <p className="text-sm text-gray-600 whitespace-pre-wrap bg-gray-50 rounded-xl p-3">
            {soiree.notes}
          </p>
        </div>
      )}

      {soiree.participants.length === 0 &&
        soiree.activites.length === 0 &&
        !soiree.notes && (
          <div className="text-center py-8 text-gray-400">
            <div className="text-4xl mb-2">✨</div>
            <p className="text-sm">
              Commencez par ajouter des amis et des activités !
            </p>
          </div>
        )}
    </div>
  );
}

function MiniStat({
  value,
  label,
  onClick,
}: {
  value: string | number;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="text-center bg-violet-50 hover:bg-violet-100 rounded-xl p-3 transition-colors w-full"
    >
      <div className="text-2xl font-bold text-violet-700">{value}</div>
      <div className="text-xs text-gray-500 mt-0.5">{label}</div>
    </button>
  );
}
