import { buttons } from './ui';

interface Props {
  title: string;
  onShare: () => void;
  onPrint: () => void;
  onLoadSample?: () => void;
}

export function Footer({ title, onShare, onPrint, onLoadSample }: Props) {
  const wordmark = title.trim() || 'Call Sheet';
  // Scale with length so short titles are giant and long ones still mostly fit.
  const size = Math.min(34, Math.max(9, 170 / wordmark.length));

  return (
    <footer id="share" className="overflow-hidden bg-ember">
      <div className="flex flex-wrap justify-center gap-3 px-4 pt-6">
        <button type="button" className={buttons.dark} onClick={onShare}>Copy share link</button>
        <button type="button" className={buttons.dark} onClick={onPrint}>Print</button>
        {onLoadSample && (
          <button type="button" className={buttons.dark} onClick={onLoadSample}>Load sample</button>
        )}
      </div>
      <p
        aria-hidden
        className="mt-32 -mb-[0.22em] select-none whitespace-nowrap text-center font-bold leading-none tracking-tighter text-peach/60"
        style={{ fontSize: `${size}vw` }}
      >
        {wordmark}
      </p>
    </footer>
  );
}
