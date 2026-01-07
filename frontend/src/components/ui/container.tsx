import { twMerge } from "tailwind-merge";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

const Container = ({ children, className }: ContainerProps) => {
  return (
    <div className={twMerge("max-w-7xl mx-auto px-6", className)}>
      {children}
    </div>
  );
};

export default Container;
