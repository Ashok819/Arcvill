import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface BaseProps {
  label: string;
  id: string;
}

type InputProps = BaseProps &
  InputHTMLAttributes<HTMLInputElement> & { as?: "input" };

type TextareaProps = BaseProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & { as: "textarea" };

export default function FormField(props: InputProps | TextareaProps) {
  const { label, id } = props;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-xs text-ink-secondary tracking-wide uppercase">
        {label}
      </label>
      {props.as === "textarea" ? (
        <textarea
          id={id}
          rows={5}
          {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          className="bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-ink-primary text-sm placeholder:text-ink-muted focus:border-gold outline-none transition-colors resize-none"
        />
      ) : (
        <input
          id={id}
          {...(props as InputHTMLAttributes<HTMLInputElement>)}
          className="bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-ink-primary text-sm placeholder:text-ink-muted focus:border-gold outline-none transition-colors"
        />
      )}
    </div>
  );
}
