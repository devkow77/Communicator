import { twMerge } from "tailwind-merge";

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
};

const Button = ({ children, className }: ButtonProps) => {
  return (
    <button
      className={twMerge(
        "cursor-pointer bg-white px-4 py-2 text-center font-medium text-black duration-200",
        className,
      )}
    >
      {children}
    </button>
  );
};

export default Button;
