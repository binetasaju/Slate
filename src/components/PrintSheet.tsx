import { buildTimeline } from '../lib/timeline';
import { formatDate } from '../lib/time';
import type { Sheet } from '../types';

/** Hidden on screen; the only thing on paper. A table fits far more on a page than cards. */
export function PrintSheet({ sheet }: { sheet: Sheet }) {
  const { day } = sheet;
  const cell = 'border-b border-black/30 py-1.5 pr-3 align-top';

  return (
    <div className="hidden text-[11pt] leading-snug text-black print:block">
      <h1 className="break-words text-2xl font-bold">{day.title || 'Untitled production'}</h1>
      <p className="mt-1">Call sheet · {day.date ? formatDate(day.date) : 'Date not set'}</p>
      <p>Location: {day.location || 'Not set'}</p>
      <p className="font-bold">General call: {day.callTime || 'Not set'}</p>
      <table className="mt-4 w-full border-collapse text-left">
        <thead>
          <tr className="border-b-2 border-black">
            <th className="py-1 pr-3">Time</th>
            <th className="py-1 pr-3">Type</th>
            <th className="py-1">Details</th>
          </tr>
        </thead>
        <tbody>
          {buildTimeline(sheet).map((item) => (
            <tr key={`${item.kind}-${item.id}`} className="break-inside-avoid">
              <td className={`${cell} font-bold tabular-nums`}>{item.time || 'TBC'}</td>
              <td className={`${cell} whitespace-nowrap`}>
                {item.kind === 'scene' ? `Scene ${item.scene.number}` : 'Cast call'}
              </td>
              <td className={`${cell} break-words`}>
                {item.kind === 'scene'
                  ? [item.scene.intExt, item.scene.description, item.scene.dayNight].filter(Boolean).join(' · ')
                  : `${item.member.name} as ${item.member.character}`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
