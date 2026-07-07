const PasswordStrength = ({ password }) => {

  let strength = 0;

  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  const colors = [
    "bg-zinc-700",
    "bg-red-500",
    "bg-yellow-500",
    "bg-blue-500",
    "bg-green-500",
  ];

  const labels = [
    "",
    "Weak",
    "Fair",
    "Good",
    "Strong",
  ];

  return (
    <div className="mt-3">

      <div className="flex gap-2">

        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-2 flex-1 rounded-full ${
              i < strength ? colors[strength] : "bg-zinc-700"
            }`}
          />
        ))}

      </div>

      {password && (
        <p className="mt-2 text-sm text-zinc-400">
          Strength: {labels[strength]}
        </p>
      )}

    </div>
  );
};

export default PasswordStrength;