
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Mail } from "lucide-react";

import { useAuth } from "../hooks/useAuth";

import AuthLayout from "../components/AuthLayout";
import FormInput from "../components/FormInput";
import PasswordInput from "../../../components/ui/PasswordInput";
import SocialLogin from "../components/SocialLogin";
import Button from "../../../components/ui/Button";

const Login = () => {

  const navigate = useNavigate();

  const { loading, handleLogin } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");

    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }

    const result = await handleLogin({
      email,
      password,
    });

    if (result.success) {
      navigate("/dashboard");
    } else {
      setError(result.message || "Login failed.");
    }
  };

  return (
    <AuthLayout
      title="Welcome Back 👋"
      subtitle="Sign in to continue your interview preparation."
    >

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <FormInput
          label="Email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <PasswordInput
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <div className="flex justify-end">

          <button
            type="button"
            className="text-sm text-blue-400 hover:text-blue-300"
          >
            Forgot Password?
          </button>

        </div>

        <Button
          loading={loading}
          className="w-full"
        >
          Sign In
        </Button>

      </form>

      <SocialLogin />

      <p className="mt-8 text-center text-zinc-400">

        Don't have an account?{" "}

        <Link
          to="/register"
          className="font-medium text-blue-400 hover:text-blue-300"
        >
          Create one
        </Link>

      </p>

    </AuthLayout>
  );
};

export default Login;