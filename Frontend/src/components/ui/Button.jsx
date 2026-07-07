import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import Spinner from "./Spinner";

const Button = ({
  children,
  variant = "primary",
  loading = false,
  className,
  ...props
}) => {
  const variants = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20",

    secondary:
      "bg-zinc-800 hover:bg-zinc-700 text-white",

    outline:
      "border border-zinc-700 hover:bg-zinc-900 text-white",

    danger:
      "bg-red-600 hover:bg-red-700 text-white",
  };

  return (
    <button
      className={twMerge(
        clsx(
          "inline-flex items-center justify-center h-11 px-5 rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap",
          variants[variant],
          className
        )
      )}
      disabled={loading}
      {...props}
    >
      <div className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
        {loading && <Spinner size={16} />}
        {children}
      </div>
    </button>
  );
};

export default Button;