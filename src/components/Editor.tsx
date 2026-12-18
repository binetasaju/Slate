import { validateCast, validateScene } from '../lib/validation';
import type { CastInput, DayNight, IntExt, SceneInput, Sheet } from '../types';
import { Field, Select } from './fields';
import { ItemEditor } from './ItemEditor';
import { PasteBox } from './PasteBox';
import { ShootDayForm } from './ShootDayForm';

const blankScene: SceneInput = { number: '', description: '', time: '', intExt: '', dayNight: '' };
const blankCast: CastInput = { name: '', character: '', callTime: '' };

interface Props {
  sheet: Sheet;
  onChange: (sheet: Sheet) => void;
  editRequest: string | null;
  onEditStarted: () => void;
}

export function Editor({ sheet, onChange, editRequest, onEditStarted }: Props) {
  return (
    <div className="min-w-0 space-y-4">
      <ShootDayForm day={sheet.day} onChange={(day) => onChange({ ...sheet, day })} />

      <ItemEditor<SceneInput>
        id="scenes"
        editRequest={editRequest}
        onEditStarted={onEditStarted}
        noun="scene"
        items={sheet.scenes}
        blank={blankScene}
        validate={validateScene}
        onChange={(scenes) =>
          onChange({ ...sheet, scenes: scenes.map((s) => ({ ...s, intExt: s.intExt as IntExt, dayNight: s.dayNight as DayNight })) })
        }
        fields={(bind) => (
          <>
            <Field label="Scene number" {...bind('number')} />
            <Field label="Time (optional)" type="time" {...bind('time')} />
            <Field label="Short description (optional)" className="sm:col-span-2" {...bind('description')} />
            <Select label="INT / EXT" options={['INT', 'EXT', 'INT/EXT']} {...bind('intExt')} />
            <Select label="Day / Night" options={['DAY', 'NIGHT']} {...bind('dayNight')} />
          </>
        )}
      />

      <PasteBox
        count={sheet.scenes.length}
        onAdd={(added) => onChange({ ...sheet, scenes: [...sheet.scenes, ...added] })}
      />

      <ItemEditor<CastInput>
        id="cast"
        editRequest={editRequest}
        onEditStarted={onEditStarted}
        noun="cast member"
        items={sheet.cast}
        blank={blankCast}
        validate={validateCast}
        onChange={(cast) => onChange({ ...sheet, cast })}
        fields={(bind) => (
          <>
            <Field label="Name" {...bind('name')} />
            <Field label="Character" {...bind('character')} />
            <Field label="Call time" type="time" {...bind('callTime')} />
          </>
        )}
      />
    </div>
  );
}
