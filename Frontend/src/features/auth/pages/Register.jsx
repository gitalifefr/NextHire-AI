import { useState } from "react";
import { Link, useNavigate } from "react-router";

import { useAuth } from "../hooks/useAuth";

import AuthLayout from "../components/AuthLayout";
import FormInput from "../components/FormInput";
import PasswordInput from "../../../components/ui/PasswordInput";
import PasswordStrength from "../components/PasswordStrength";
import SocialLogin from "../components/SocialLogin";
import Button from "../../../components/ui/Button";

const Register = () => {
  const navigate = useNavigate();

  const { loading, handleRegister } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [accepted, setAccepted] = useState(false);

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!username.trim()) {
      setError("Please enter a username.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!accepted) {
      setError("Please accept the Terms & Conditions.");
      return;
    }

    const result = await handleRegister({
      username,
      email,
      password,
    });

    if (result?.success) {
      navigate("/dashboard");
    } else {
      setError(result?.message || "Registration failed.");
    }
  };

  return (
    <AuthLayout
      title="Create Account 🚀"
      subtitle="Start preparing for interviews with AI."
    >
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <FormInput
          label="Username"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <FormInput
          label="Email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <PasswordInput
          label="Password"
          placeholder="Create a strong password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <PasswordStrength password={password} />

        <PasswordInput
          label="Confirm Password"
          id="confirmPassword"
          name="confirmPassword"
          placeholder="Confirm your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <label className="flex items-center gap-3 text-sm text-zinc-400">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="h-4 w-4 accent-blue-600"
          />

          I agree to the Terms & Conditions
        </label>

        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <Button
          loading={loading}
          className="w-full"
        >
          Create Account
        </Button>
      </form>

      <SocialLogin />

      <p className="mt-8 text-center text-zinc-400">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-medium text-blue-400 hover:text-blue-300"
        >
          Sign In
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Register;