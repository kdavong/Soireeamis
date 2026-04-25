export interface Friend {
  id: string;
  name: string;
  color: string;
}

export type ActivityType = 'jeu' | 'film' | 'musique' | 'repas' | 'sport' | 'autre';

export interface Activity {
  id: string;
  nom: string;
  type: ActivityType;
  rating: number;
  notes: string;
}

export interface Expense {
  id: string;
  description: string;
  montant: number;
  payePar: string;
  repartiEntre: string[];
}

export type SoireeStatus = 'a-venir' | 'en-cours' | 'terminee';

export interface Soiree {
  id: string;
  titre: string;
  date: string;
  lieu: string;
  participants: Friend[];
  activites: Activity[];
  depenses: Expense[];
  notes: string;
  statut: SoireeStatus;
  emoji: string;
  createdAt: string;
}
