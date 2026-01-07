import { twMerge } from "tailwind-merge";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

const Container = ({ children, className }: ContainerProps) => {
  return (
    <div
      className={twMerge("relative mx-auto w-full max-w-7xl px-6", className)}
    >
      {children}
    </div>
  );
};

export default Container;
