import { useState, useEffect } from 'react';
import { Save, Check } from 'lucide-react';
import { Soiree } from '../../types';
import { useSoireeStore } from '../../store/useSoireeStore';

export default function NotesTab({ soiree }: { soiree: Soiree }) {
  const [notes, setNotes] = useState(soiree.notes);
  const [saved, setSaved] = useState(true);
  const updateSoiree = useSoireeStore((s) => s.updateSoiree);

  useEffect(() => {
    setNotes(soiree.notes);
    setSaved(true);
  }, [soiree.id]);

  const handleChange = (value: string) => {
    setNotes(value);
    setSaved(false);
  };

  const handleSave = () => {
    updateSoiree(soiree.id, { notes });
    setSaved(true);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-gray-900">Notes & Souvenirs</h2>
        {!saved ? (
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 bg-violet-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-violet-700 transition-colors"
          >
            <Save size={13} />
            Sauvegarder
          </button>
        ) : (
          notes && (
            <span className="flex items-center gap-1 text-xs text-green-600">
              <Check size={12} />
              Sauvegardé
            </span>
          )
        )}
      </div>
      <textarea
        value={notes}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Écrivez vos notes, souvenirs, moments forts de la soirée..."
        className="w-full h-52 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-300 text-sm text-gray-800 placeholder-gray-400 resize-none"
      />
    </div>
  );
}
