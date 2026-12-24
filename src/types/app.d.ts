/* Shapes of the saved data, for VS Code autocomplete and hover only. The build ignores this folder.
   Everything is stored on the phone in localStorage; keys are listed in core/0100-setup-and-saved-data.js. */

/** One Rosary prayed in the Daily Rosary (not the novena). */
interface Rosary {
  id: string;
  /** when it was prayed (ISO time) */
  at: string;
  /** the day it counts for, "YYYY-MM-DD" on the phone's clock */
  day: string;
  set: 'Joyful' | 'Sorrowful' | 'Glorious' | 'Luminous';
  lang: 'en' | 'la';
  /** "app" = finished with the Finish button, "mark" = marked prayed from a real rosary */
  src: 'app' | 'mark';
}

interface Reflection {
  text: string;
  at?: string;
  [key: string]: any;
}

/** A 54-Day Rosary Novena. days[i] is when Day i+1 was prayed (ISO time), or null. */
interface Novena {
  id: string;
  intention: string;
  /** when the novena was begun (ISO time); the schedule counts days from here */
  start: string;
  createdAt: number;
  days: (string | null)[];
  reflections: (Reflection | null)[];
  completedAt: string | null;
}

interface JournalEntry {
  id: string;
  text: string;
  createdAt: number;
  /** the novena this intention was used for, once used */
  usedIn?: string;
}

/** Everything saved under LS_KEY ("rosegarden-data"). */
interface AppState {
  v: number;
  rosaries: Rosary[];
  /** Daily Rosary reflections by day ("YYYY-MM-DD") */
  reflections: Record<string, Reflection>;
  intention: string;
  journal: JournalEntry[];
  novenas: Novena[];
  currentNovenaId: string | null;
  /** achievement id → when it was earned */
  badges: Record<string, string>;
  updatedAt: number;
}

/** Today's progress through the prayers, saved under LS_KEY + "-dec". Cleared when the day changes. */
interface PrayerProgress {
  /** the day this progress belongs to */
  day: string;
  /** row key ("d:Joyful:3", "n:<novena id>:8:i") → how many beads of that row are said */
  c: Record<string, number>;
  /** a Rosary's base key → the record it was counted as (a Rosary id, a novena day time, or "x") */
  rec: Record<string, string>;
}
