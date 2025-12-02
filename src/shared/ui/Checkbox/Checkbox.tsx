import { forwardRef, InputHTMLAttributes, ReactNode } from "react";
import "./Checkbox.css";

interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  label?: string;
  children?: ReactNode;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onToggle?: (id?: string) => void;
  id?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    { label, children, className = "", onChange, onToggle, id, ...props },
    ref
  ) => {
    const handleClick = (e: React.MouseEvent) => {
      e.stopPropagation();
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (onToggle && id) {
        onToggle(id);
      } else if (onChange) {
        onChange(e);
      }
    };

    return (
      <label className={`checkbox ${className}`} onClick={handleClick}>
        <input
          ref={ref}
          type="checkbox"
          className="checkbox__input"
          onChange={handleChange}
          {...props}
        />
        {label && <span className="checkbox__label">{label}</span>}
        {children}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";
