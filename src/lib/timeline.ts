import type { CastMember, Scene, Sheet } from '../types';
import { parseTime } from './time';

export type TimelineItem =
  | { kind: 'scene'; id: string; time: string; scene: Scene }
  | { kind: 'cast'; id: string; time: string; member: CastMember };

export type Filter = 'all' | 'scenes' | 'cast';

const sortKey = (item: TimelineItem) => parseTime(item.time) ?? Number.POSITIVE_INFINITY;

/**
 * Merges scenes and cast calls, earliest first. Untimed items go last.
 * At the same time, cast calls come before scenes, then entry order is kept.
 */
export function buildTimeline(sheet: Pick<Sheet, 'scenes' | 'cast'>, filter: Filter = 'all'): TimelineItem[] {
  const cast: TimelineItem[] =
    filter === 'scenes'
      ? []
      : sheet.cast.map((member) => ({ kind: 'cast', id: member.id, time: member.callTime, member }));
  const scenes: TimelineItem[] =
    filter === 'cast'
      ? []
      : sheet.scenes.map((scene) => ({ kind: 'scene', id: scene.id, time: scene.time, scene }));

  return [...cast, ...scenes].sort((a, b) => {
    const x = sortKey(a);
    const y = sortKey(b);
    return x === y ? 0 : x < y ? -1 : 1;
  });
}
