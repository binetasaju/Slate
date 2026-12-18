import { useId, type InputHTMLAttributes, type SelectHTMLAttributes } from 'react';

const control =
  'mt-1 min-h-11 w-full rounded-field border border-white/10 bg-canvas px-3 text-base text-ink transition hover:border-white/25 aria-[invalid=true]:border-accent';
const labelClass = 'block text-meta font-semibold uppercase tracking-widest text-muted';

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string };

export function Field({ label, error, className = '', ...props }: FieldProps) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>{label}</label>
      <input
        id={id}
        className={`${control} block min-w-0 appearance-none text-left`}
        maxLength={300}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && <p id={`${id}-error`} className="mt-1 text-xs text-chip-text">{error}</p>}
    </div>
  );
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & { label: string; options: string[] };

export function Select({ label, options, ...props }: SelectProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={labelClass}>{label}</label>
      <select id={id} className={control} {...props}>
        <option value="">None</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}
