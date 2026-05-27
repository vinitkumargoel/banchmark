import { type ChangeEvent } from 'react';

type Option = { value: string; label: string };
interface RadioGroupProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}

export function RadioGroup({ options, value, onChange }: RadioGroupProps) {
  return (
    <div className="flex flex-wrap gap-3" role="radiogroup">
      {options.map((option) => {
        const checked = value === option.value;
        return (
          <label key={option.value} className="inline-flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="radio"
              checked={checked}
              onChange={(event: ChangeEvent<HTMLInputElement>) => event.target.checked && onChange(option.value)}
              name="radio-group"
            />
            {option.label}
          </label>
        );
      })}
    </div>
  );
}
