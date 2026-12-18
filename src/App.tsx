import { useCallback, useEffect, useState } from 'react';
import { DayPicker } from './components/DayPicker';
import { Editor } from './components/Editor';
import { Footer } from './components/Footer';
import { Intro } from './components/Intro';
import { Navbar } from './components/Navbar';
import { PrintSheet } from './components/PrintSheet';
import { ShootCard } from './components/ShootCard';
import { Timeline, type RowActions } from './components/Timeline';
import { Tutorial } from './components/Tutorial';
import { buttons, Divider, EmptyState } from './components/ui';
import { activeSheet, addDay, removeActive, updateActive } from './lib/book';
import { shareUrl } from './lib/share';
import { isEmptySheet } from './lib/sheet';
import { loadBook, saveBook } from './lib/storage';
import { useSharedSheet } from './lib/useSharedSheet';

type Notice = { message: string; link?: string } | null;

const scrollTo = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function App() {
  const [started, setStarted] = useState(false);
  const start = useCallback(() => {
    window.scrollTo(0, 0);
    setStarted(true);
  }, []);
  const [book, setBook] = useState(loadBook);
  const sheet = activeSheet(book);
  const [editing, setEditing] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [shared, leaveShared] = useSharedSheet();
  const [tutorial, setTutorial] = useState(false);
  const [editRequest, setEditRequest] = useState<string | null>(null);
  const clearEditRequest = useCallback(() => setEditRequest(null), []);
  const closeTutorial = useCallback(() => setTutorial(false), []);

  const current = shared?.sheet ?? sheet;
  const isEditing = editing && !shared;

  useEffect(() => {
    setSaveFailed(!saveBook(book));
  }, [book]);

  useEffect(() => setNotice(null), [shared]);

  // Confirmation toasts clear themselves; ones holding a link stay until dismissed.
  useEffect(() => {
    if (!notice || notice.link) return;
    const timer = setTimeout(() => setNotice(null), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  const showTutorial = () => {
    setEditing(true);
    setTutorial(true);
  };

  const newDay = () => {
    setBook(addDay(book));
    setEditing(true);
    window.scrollTo(0, 0);
  };

  const deleteDay = () => {
    const name = sheet.day.title || 'this shoot day';
    if (window.confirm(`Delete "${name}" with its scenes and cast? This cannot be undone.`)) {
      setBook(removeActive(book));
    }
  };

  const rowActions: RowActions = {
    onEdit: setEditRequest,
    onDelete: (item, title) => {
      if (!window.confirm(`Delete ${item.kind === 'scene' ? 'scene' : 'cast member'} "${title}"?`)) return;
      setBook(
        updateActive(book, {
          ...sheet,
          scenes: sheet.scenes.filter((s) => s.id !== item.id),
          cast: sheet.cast.filter((c) => c.id !== item.id),
        }),
      );
    },
  };

  // A shared sheet is added alongside your own days, never over them.
  const copyToMine = () => {
    if (!shared?.sheet) return;
    setBook(addDay(book, shared.sheet));
    leaveShared();
    setEditing(true);
  };

  const share = async () => {
    if (isEmptySheet(current)) {
      setNotice({ message: 'Add some details before sharing.' });
      return;
    }
    const link = shareUrl(current, window.location.origin + window.location.pathname);
    try {
      await navigator.clipboard.writeText(link);
      setNotice({ message: 'Share link copied.' });
    } catch {
      setNotice({ message: 'Copy this link:', link });
    }
  };

  const print = () => window.print();

  const primary = shared?.sheet
    ? { label: 'Edit a copy', onClick: copyToMine }
    : shared
      ? { label: 'My sheet', onClick: leaveShared }
      : { label: editing ? 'Done' : 'Edit', onClick: () => setEditing(!editing) };

  const links = [
    { label: isEditing ? 'Shoot day' : 'Overview', onClick: isEditing ? scrollTo('shoot-day') : () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
    { label: isEditing ? 'Cast' : 'Timeline', onClick: scrollTo(isEditing ? 'cast' : 'timeline') },
    { label: 'Share', onClick: share },
    { label: 'Print', onClick: print },
    ...(shared ? [] : [{ label: 'New day', onClick: newDay }]),
  ];

  if (!started) {
    return (
      <>
        <Intro onContinue={start} />
        <PrintSheet sheet={current} />
      </>
    );
  }

  return (
    <>
      <div className="overflow-x-clip print:hidden">
        <div className="motion-safe:animate-page-in">
        <Navbar links={links} primary={primary} onHome={() => {
          setTutorial(false);
          setStarted(false);
        }} />
        <main>
          {shared && !shared.sheet ? (
            <div className="mx-auto max-w-xl px-4 py-24">
              <EmptyState title="This share link is broken">
                <p>It may have been cut off when it was copied. Ask the sender for a new one.</p>
                <button type="button" className={`${buttons.primary} mt-4`} onClick={leaveShared}>Go to my sheet</button>
              </EmptyState>
            </div>
          ) : (
            <>
              {!shared && (book.days.length > 1 || !isEmptySheet(sheet)) && (
                <DayPicker
                  book={book}
                  wide={isEditing}
                  onSelect={(activeId) => setBook({ ...book, activeId })}
                  onAdd={newDay}
                  onDelete={deleteDay}
                />
              )}

              {!isEditing && (isEmptySheet(current) ? <div className="h-4" /> : <ShootCard day={current.day} />)}

              {shared && (
                <div className="mx-auto mb-8 flex max-w-xl flex-col items-center gap-3 px-4 text-center">
                  <p className="text-sm text-muted">You are viewing a shared, read-only call sheet.</p>
                  <button type="button" className={buttons.primary} onClick={copyToMine}>Copy to my sheets / Edit a copy</button>
                  <button type="button" className={buttons.ghost} onClick={leaveShared}>Back to my sheet</button>
                </div>
              )}

              {saveFailed && (
                <p role="alert" className="px-4 pb-4 text-center text-sm text-chip-text">
                  This browser is not saving changes. Copy a share link to keep your work.
                </p>
              )}

              {!shared && !isEditing && isEmptySheet(sheet) && (
                <div className="mx-auto mb-8 max-w-xl px-4">
                  <EmptyState title="Start your slate">
                    <p>Add your shoot day, scenes and cast.</p>
                    <div className="mt-4 flex justify-center gap-2">
                      <button type="button" className={buttons.primary} onClick={() => setEditing(true)}>Start editing</button>
                      <button type="button" className={buttons.dark} onClick={showTutorial}>How to create</button>
                    </div>
                  </EmptyState>
                </div>
              )}

              {isEditing ? (
                <div className="mx-auto max-w-5xl px-5 pt-4">
                  <div className="grid items-start gap-6 lg:grid-cols-2">
                    <Editor key={book.activeId} sheet={sheet} onChange={(next) => setBook(updateActive(book, next))} editRequest={editRequest} onEditStarted={clearEditRequest} />
                    {/* After the form in the page, so phones show the form first. */}
                    <section
                      aria-label="Preview"
                      className="min-w-0 lg:sticky lg:top-20 lg:order-first lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto"
                    >
                      {isEmptySheet(sheet) ? (
                        <EmptyState title="Your call sheet will appear here">Start typing to see it.</EmptyState>
                      ) : (
                        <>
                          <ShootCard day={sheet.day} compact />
                          <Timeline sheet={sheet} compact actions={rowActions} />
                        </>
                      )}
                    </section>
                  </div>
                  <div id="share" className="mt-8 flex flex-col justify-center gap-3 border-t border-white/10 py-8 sm:flex-row">
                    <button type="button" className={`${buttons.primary} sm:w-48`} onClick={print}>Print</button>
                    <button type="button" className={`${buttons.dark} sm:w-48`} onClick={share}>Copy share link</button>
                    <button type="button" className={`${buttons.dark} sm:w-48`} onClick={showTutorial}>How to create</button>
                  </div>
                </div>
              ) : (
                (shared || !isEmptySheet(sheet)) && <Timeline sheet={current} />
              )}
            </>
          )}
        </main>
        {!isEditing && (
          <>
            <Divider />
            <Footer
              title={current.day.title}
              onShare={share}
              onPrint={print}
              onHelp={shared ? undefined : showTutorial}
              onNewDay={shared ? undefined : newDay}
            />
    
          </>
        )}
        </div>

        {tutorial && isEditing && <Tutorial onClose={closeTutorial} />}

        <div aria-live="polite" className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-4">
          {notice && (
            <div className="w-full max-w-md rounded-card bg-pill p-3 shadow-2xl ring-1 ring-white/10">
              <div className="flex items-center justify-between gap-3">
                <p className="pl-1 text-sm font-semibold">{notice.message}</p>
                <button type="button" className={buttons.ghost} onClick={() => setNotice(null)}>Close</button>
              </div>
              {notice.link && (
                <input
                  readOnly
                  aria-label="Share link"
                  value={notice.link}
                  onFocus={(e) => e.target.select()}
                  className="mt-2 w-full rounded-field bg-canvas px-3 py-2 text-base"
                />
              )}
            </div>
          )}
        </div>
      </div>
      <PrintSheet sheet={current} />
    </>
  );
}
