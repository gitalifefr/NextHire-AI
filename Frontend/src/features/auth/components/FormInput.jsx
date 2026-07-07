const FormInput = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  ...props
}) => {
  return (
    <div className="space-y-2">

      <label className="text-sm font-medium text-zinc-300">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-zinc-950 px-4 py-3 text-white outline-none transition-all
        ${
          error
            ? "border-red-500 focus:border-red-500"
            : "border-zinc-700 focus:border-blue-500"
        }`}
        {...props}
      />

      {error && (
        <p className="text-sm text-red-400">
          {error}
        </p>
      )}

    </div>
  );
};

export default FormInput;