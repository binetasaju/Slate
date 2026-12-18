export type IntExt = '' | 'INT' | 'EXT' | 'INT/EXT';
export type DayNight = '' | 'DAY' | 'NIGHT';

export interface Scene {
  id: string;
  number: string;
  description: string;
  /** "HH:MM" (24h), or "" when not scheduled yet. */
  time: string;
  intExt: IntExt;
  dayNight: DayNight;
}

export interface CastMember {
  id: string;
  name: string;
  character: string;
  callTime: string;
}

export interface ShootDay {
  title: string;
  /** "YYYY-MM-DD" */
  date: string;
  location: string;
  callTime: string;
}

export interface Sheet {
  day: ShootDay;
  scenes: Scene[];
  cast: CastMember[];
}

export type SceneInput = Omit<Scene, 'id'>;
export type CastInput = Omit<CastMember, 'id'>;
