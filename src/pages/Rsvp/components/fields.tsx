import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

const labelClass = "text-[11px] tracking-[0.3em] uppercase text-sage-deep/60";
const underlined =
  "mt-1 min-h-11 w-full rounded-none text-base bg-transparent border-b border-sage-deep/30 py-2 text-sage-deep focus:border-gold outline-none";

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className={`block ${labelClass}`}>
      {children}
    </label>
  );
}

export function TextField({
  label,
  id,
  ...props
}: { label: string; id: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <input id={id} name={id} {...props} className={underlined} />
    </div>
  );
}

export function TextAreaField({
  label,
  id,
  ...props
}: { label: string; id: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <textarea
        id={id}
        name={id}
        {...props}
        className="mt-2 w-full rounded-none text-base bg-transparent border border-sage-deep/20 p-3 text-sage-deep focus:border-gold outline-none resize-none"
      />
    </div>
  );
}

export function RadioCards({
  legend,
  name,
  options,
  defaultValue,
}: {
  legend: string;
  name: string;
  options: { value: string; label: string }[];
  defaultValue: string;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className="mt-2 flex gap-3">
        {options.map((opt) => (
          <label key={opt.value} className="flex-1">
            <input
              type="radio"
              name={name}
              value={opt.value}
              defaultChecked={opt.value === defaultValue}
              className="peer sr-only"
            />
            <span className="flex h-full min-h-12 items-center justify-center text-center px-3 py-3 border border-sage-deep/30 text-sage-deep text-sm cursor-pointer peer-checked:bg-sage-deep peer-checked:text-cream peer-focus-visible:ring-2 peer-focus-visible:ring-gold transition-colors">
              {opt.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
