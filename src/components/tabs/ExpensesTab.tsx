import { useState } from 'react';
import { Plus, Trash2, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Soiree } from '../../types';
import { useSoireeStore } from '../../store/useSoireeStore';

export default function ExpensesTab({ soiree }: { soiree: Soiree }) {
  const [showForm, setShowForm] = useState(false);
  const [description, setDescription] = useState('');
  const [montant, setMontant] = useState('');
  const [payePar, setPayePar] = useState(soiree.participants[0]?.id ?? '');
  const [repartiEntre, setRepartiEntre] = useState<string[]>(
    soiree.participants.map((p) => p.id),
  );
  const addExpense = useSoireeStore((s) => s.addExpense);
  const removeExpense = useSoireeStore((s) => s.removeExpense);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(montant);
    if (!description.trim() || isNaN(amount) || amount <= 0 || !payePar || repartiEntre.length === 0)
      return;
    addExpense(soiree.id, {
      description: description.trim(),
      montant: amount,
      payePar,
      repartiEntre,
    });
    setDescription('');
    setMontant('');
    setShowForm(false);
  };

  const openForm = () => {
    setPayePar(soiree.participants[0]?.id ?? '');
    setRepartiEntre(soiree.participants.map((p) => p.id));
    setShowForm(true);
  };

  const toggleReparti = (friendId: string) => {
    setRepartiEntre((prev) =>
      prev.includes(friendId) ? prev.filter((id) => id !== friendId) : [...prev, friendId],
    );
  };

  const totalDepenses = soiree.depenses.reduce((sum, d) => sum + d.montant, 0);

  const balances = soiree.participants.map((p) => {
    let paid = 0;
    let owed = 0;
    for (const d of soiree.depenses) {
      if (d.payePar === p.id) paid += d.montant;
      if (d.repartiEntre.includes(p.id) && d.repartiEntre.length > 0) {
        owed += d.montant / d.repartiEntre.length;
      }
    }
    return { ...p, balance: paid - owed };
  });

  if (soiree.participants.length === 0) {
    return (
      <div className="text-center py-8 space-y-2">
        <div className="text-3xl">👥</div>
        <p className="text-sm text-gray-500">
          Ajoutez des participants d'abord pour gérer les dépenses
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-gray-900">Dépenses</h2>
        <button
          onClick={openForm}
          className="flex items-center gap-1 text-sm text-violet-600 hover:text-violet-800 font-medium"
        >
          <Plus size={15} />
          Ajouter
        </button>
      </div>

      {totalDepenses > 0 && (
        <div className="bg-violet-50 rounded-xl p-3 flex justify-between items-center">
          <span className="text-sm text-gray-600">Total</span>
          <span className="font-bold text-violet-700">{totalDepenses.toFixed(2)} €</span>
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="bg-violet-50 rounded-xl p-4 space-y-3 border border-violet-100"
        >
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description (ex : Pizza, Cinéma...)"
            autoFocus
            className="w-full px-3 py-2 rounded-lg border border-violet-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 text-gray-900 placeholder-gray-400"
          />
          <input
            type="number"
            value={montant}
            onChange={(e) => setMontant(e.target.value)}
            placeholder="Montant (€)"
            min="0"
            step="0.01"
            className="w-full px-3 py-2 rounded-lg border border-violet-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 text-gray-900 placeholder-gray-400"
          />
          <div>
            <p className="text-xs text-gray-500 mb-1.5">Payé par</p>
            <div className="flex flex-wrap gap-1.5">
              {soiree.participants.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPayePar(p.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium text-white transition-all ${
                    payePar === p.id ? 'ring-2 ring-offset-1 ring-violet-500 scale-105' : 'opacity-60'
                  }`}
                  style={{ backgroundColor: p.color }}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1.5">Réparti entre</p>
            <div className="flex flex-wrap gap-1.5">
              {soiree.participants.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => toggleReparti(p.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium text-white transition-opacity ${
                    repartiEntre.includes(p.id) ? 'opacity-100' : 'opacity-30'
                  }`}
                  style={{ backgroundColor: p.color }}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={
                !description.trim() ||
                !montant ||
                parseFloat(montant) <= 0 ||
                !payePar ||
                repartiEntre.length === 0
              }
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

      {soiree.depenses.length === 0 ? (
        !showForm && (
          <p className="text-sm text-gray-400 text-center py-4">
            Aucune dépense pour l'instant
          </p>
        )
      ) : (
        <>
          <div className="space-y-2">
            {soiree.depenses.map((d) => {
              const payer = soiree.participants.find((p) => p.id === d.payePar);
              const sharePerPerson =
                d.repartiEntre.length > 0 ? d.montant / d.repartiEntre.length : 0;
              return (
                <div key={d.id} className="bg-gray-50 rounded-xl p-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-800 text-sm">{d.description}</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Payé par{' '}
                        {payer ? (
                          <span className="font-medium" style={{ color: payer.color }}>
                            {payer.name}
                          </span>
                        ) : (
                          'inconnu'
                        )}
                        {sharePerPerson > 0 &&
                          ` · ${sharePerPerson.toFixed(2)} €/pers.`}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                      <span className="font-semibold text-gray-900">
                        {d.montant.toFixed(2)} €
                      </span>
                      <button
                        onClick={() => removeExpense(soiree.id, d.id)}
                        className="text-red-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  {d.repartiEntre.length > 0 &&
                    d.repartiEntre.length < soiree.participants.length && (
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {d.repartiEntre.map((rid) => {
                          const p = soiree.participants.find((pp) => pp.id === rid);
                          return p ? (
                            <span
                              key={rid}
                              className="text-xs px-2 py-0.5 rounded-full text-white"
                              style={{ backgroundColor: p.color }}
                            >
                              {p.name}
                            </span>
                          ) : null;
                        })}
                      </div>
                    )}
                </div>
              );
            })}
          </div>

          {soiree.depenses.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Soldes</h3>
              <div className="space-y-2">
                {balances.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                        style={{ backgroundColor: b.color }}
                      >
                        {b.name[0].toUpperCase()}
                      </div>
                      <span className="text-sm font-medium text-gray-800">{b.name}</span>
                    </div>
                    <div
                      className={`flex items-center gap-1 text-sm font-semibold ${
                        b.balance > 0.01
                          ? 'text-green-600'
                          : b.balance < -0.01
                          ? 'text-red-600'
                          : 'text-gray-400'
                      }`}
                    >
                      {b.balance > 0.01 ? (
                        <TrendingUp size={14} />
                      ) : b.balance < -0.01 ? (
                        <TrendingDown size={14} />
                      ) : (
                        <Minus size={14} />
                      )}
                      {b.balance > 0.01
                        ? `+${b.balance.toFixed(2)} €`
                        : b.balance < -0.01
                        ? `${b.balance.toFixed(2)} €`
                        : 'Équilibré'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
