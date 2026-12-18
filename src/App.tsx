import { useCallback, useEffect, useState } from 'react';
import { DayPicker } from './components/DayPicker';
import { Editor } from './components/Editor';
import { Footer } from './components/Footer';
import { Intro } from './components/Intro';
import { PrintSheet } from './components/PrintSheet';
import { ShootCard } from './components/ShootCard';
import { Timeline, type RowActions } from './components/Timeline';
import { Tutorial } from './components/Tutorial';
import { buttons, Divider, EmptyState } from './components/ui';
import { activeSheet, addDay, removeActive, updateActive } from './lib/book';
import { shareUrl } from './lib/share';
import { isEmptySheet } from './lib/sheet';
import { loadBook, markTutorialSeen, saveBook, tutorialSeen } from './lib/storage';
import { useSharedSheet } from './lib/useSharedSheet';

type Notice = { message: string; link?: string } | null;

export default function App() {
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

  const [started, setStarted] = useState(false);
  // Leaving the opening page. A first-time visitor also gets the how-to guide, once.
  const start = () => {
    window.scrollTo(0, 0);
    setStarted(true);
    if (shared || tutorialSeen() || !book.days.every((d) => isEmptySheet(d.sheet))) return;
    markTutorialSeen();
    setEditing(true);
    setTutorial(true);
  };

  const newDay = () => {
    setBook(addDay(book));
    setEditing(true);
    window.scrollTo(0, 0);
  };

  const hasContent = book.days.length > 1 || !isEmptySheet(sheet);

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
              {!shared && (hasContent || isEditing) && (
                <DayPicker
                  book={book}
                  wide={isEditing}
                  onSelect={(activeId) => setBook({ ...book, activeId })}
                  editing={isEditing}
                  onToggleEdit={() => setEditing(!editing)}
                  onAdd={newDay}
                />
              )}

              {!isEditing && (isEmptySheet(current) ? hasContent && <div className="h-4" /> : <ShootCard day={current.day} />)}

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
                <div
                  // On its own, the card sits in the middle of the screen.
                  className={`mx-auto max-w-xl px-4 ${
                    hasContent ? 'mb-8' : 'flex min-h-screen min-h-[100svh] flex-col justify-center'
                  }`}
                >
                  <EmptyState title="Start your slate">
                    <p>Add your shoot day, scenes and cast.</p>
                    <div className="mt-4 flex justify-center gap-2">
                      <button type="button" className={buttons.primary} onClick={() => setEditing(true)}>Start editing</button>
                      <button
                        type="button"
                        className={buttons.dark}
                        onClick={() => {
                          setEditing(true);
                          setTutorial(true);
                        }}
                      >
                        How to create
                      </button>
                    </div>
                  </EmptyState>
                </div>
              )}

              {isEditing ? (
                <div className="mx-auto max-w-5xl px-5 pt-4 motion-safe:animate-fade-in">
                  <div className="grid items-start gap-6 lg:grid-cols-2">
                    <Editor key={book.activeId} sheet={sheet} onChange={(next) => setBook(updateActive(book, next))} editRequest={editRequest} onEditStarted={clearEditRequest} />
                    {/* After the form in the page, so phones show the form first. */}
                    <section
                      aria-label="Preview"
                      className="min-w-0 lg:sticky lg:top-4 lg:order-first lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto"
                    >
                      <ShootCard day={sheet.day} compact />
                      <Timeline sheet={sheet} compact actions={rowActions} />
                    </section>
                  </div>
                  <div id="share" className="mt-8 flex flex-col justify-center gap-3 border-t border-white/10 py-8 sm:flex-row">
                    <button
                      type="button"
                      className={`${buttons.primary} sm:hidden`}
                      onClick={() => {
                        setEditing(false);
                        window.scrollTo(0, 0);
                      }}
                    >
                      Done
                    </button>
                    <button type="button" className={`${buttons.primary} sm:w-48`} onClick={print}>Print</button>
                    <button type="button" className={`${buttons.dark} sm:w-48`} onClick={share}>Copy share link</button>
                      <button type="button" className={`${buttons.dark} sm:w-48`} onClick={deleteDay}>Delete this day</button>
                  </div>
                </div>
              ) : (
                (shared || !isEmptySheet(sheet)) && <Timeline sheet={current} />
              )}
            </>
          )}
        </main>
        {(shared || (!isEditing && !isEmptySheet(sheet))) && (
          <>
            <Divider />
            <Footer
              title={current.day.title}
              onShare={share}
              onPrint={print}
              onEdit={shared ? undefined : () => {
            setEditing(true);
            window.scrollTo(0, 0);
          }}
          onDeleteDay={shared ? undefined : deleteDay}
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
