import type { InputHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  labeled?: boolean;
  className?: string;
  error?: string | undefined;
};

const handleLabelFormat = (name: string) => {
  const formatted = name.split("_").join(" ");
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
};

const Input = ({
  id,
  labeled = true,
  className,
  error,
  ...props
}: InputProps) => {
  return (
    <>
      {labeled && props.name && (
        <label htmlFor={id} className="mb-2 inline-block text-sm font-semibold">
          {handleLabelFormat(props.name)}
        </label>
      )}
      <input
        {...props}
        id={id}
        name={props.name}
        type={props.type}
        placeholder={props.placeholder}
        className={twMerge(
          `${error ? "border border-red-500 bg-transparent" : "bg-white/5"} w-full px-4 py-2 text-sm focus:outline-0 lg:text-base`,
          className,
        )}
      />
      <p className="-mt-2 text-xs text-red-500 lg:mt-0 lg:text-sm">{error}</p>
    </>
  );
};

export default Input;
