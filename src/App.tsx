import { useEffect, useState } from 'react';
import { Editor } from './components/Editor';
import { Hero } from './components/Hero';
import { Timeline } from './components/Timeline';
import { buttons } from './components/ui';
import { sampleSheet } from './lib/sample';
import { isEmptySheet } from './lib/sheet';
import { loadSheet, saveSheet } from './lib/storage';

export default function App() {
  const [sheet, setSheet] = useState(loadSheet);
  const [editing, setEditing] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  useEffect(() => {
    setSaveFailed(!saveSheet(sheet));
  }, [sheet]);

  return (
    <main>
      <Hero day={sheet.day} />
      {saveFailed && <p role="alert" className="px-4 pb-4 text-center text-sm text-chip-text">This browser is not saving changes.</p>}
      <div className="flex justify-center gap-2 pb-6">
        <button type="button" className={buttons.dark} onClick={() => setEditing(!editing)}>
          {editing ? 'Done' : 'Edit'}
        </button>
        {isEmptySheet(sheet) && (
          <button type="button" className={buttons.primary} onClick={() => setSheet(sampleSheet())}>Load sample</button>
        )}
      </div>
      {editing ? <Editor sheet={sheet} onChange={setSheet} /> : <Timeline sheet={sheet} />}
    </main>
  );
}
