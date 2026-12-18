import type { Sheet } from '../types';

function isoTomorrow(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** A filled-in sheet for the tests. */
export function sampleSheet(): Sheet {
  return {
    day: { title: 'The Long Night', date: isoTomorrow(), location: 'Stage 4, Riverside Studios', callTime: '07:00' },
    scenes: [
      { id: 's1', number: '12', description: 'Kitchen: Maya argues with Dev', time: '09:30', intExt: 'INT', dayNight: 'DAY' },
      { id: 's2', number: '14', description: 'Rooftop: Dev finds the letter', time: '14:00', intExt: 'EXT', dayNight: 'DAY' },
      { id: 's3', number: '7A', description: 'Hallway: the lights go out', time: '11:15', intExt: 'INT', dayNight: 'NIGHT' },
      { id: 's4', number: '21', description: 'Car park: Maya drives away', time: '18:45', intExt: 'EXT', dayNight: 'NIGHT' },
    ],
    cast: [
      { id: 'c1', name: 'Priya Nair', character: 'Maya', callTime: '07:30' },
      { id: 'c2', name: 'Sam Okafor', character: 'Dev', callTime: '08:00' },
      { id: 'c3', name: 'Lena Fischer', character: 'Ruth', callTime: '13:00' },
    ],
  };
}
