'use client';

interface InputFieldProps {
  label: string;
  id: string;
  value: number | string | undefined;
  onChange: (value: number | string | undefined) => void;
  type?: 'number' | 'text' | 'date';
  prefix?: string;
  suffix?: string;
  error?: string;
  helpText?: string;
  min?: number;
  max?: number;
  step?: number;
  optional?: boolean;
  placeholder?: string;
}

export function InputField({
  label,
  id,
  value,
  onChange,
  type = 'number',
  prefix,
  suffix,
  error,
  helpText,
  min,
  max,
  step,
  optional,
  placeholder,
}: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-gray-700">
        {label}
        {optional && <span className="ml-1 text-gray-400 font-normal">(optional)</span>}
      </label>
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3 text-gray-500 text-sm select-none">{prefix}</span>
        )}
        <input
          id={id}
          type={type}
          value={value === undefined || value === '' ? '' : value}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          onChange={(e) => {
            if (type === 'number') {
              const raw = e.target.value;
              if (raw === '' || raw === undefined) {
                onChange(undefined);
              } else {
                const n = parseFloat(raw);
                onChange(isNaN(n) ? undefined : n);
              }
            } else {
              onChange(e.target.value || undefined);
            }
          }}
          className={[
            'w-full rounded-md border px-3 py-2 text-sm shadow-sm outline-none transition',
            'focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
            prefix ? 'pl-7' : '',
            suffix ? 'pr-10' : '',
            error
              ? 'border-red-400 bg-red-50'
              : 'border-gray-300 bg-white hover:border-gray-400',
          ]
            .filter(Boolean)
            .join(' ')}
        />
        {suffix && (
          <span className="absolute right-3 text-gray-500 text-sm select-none">{suffix}</span>
        )}
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
      {helpText && !error && <p className="text-xs text-gray-500">{helpText}</p>}
    </div>
  );
}
