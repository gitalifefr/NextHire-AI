import { Link } from "react-router";
import { BriefcaseBusiness } from "lucide-react";
import Button from "../ui/Button";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        <Link
          to="/"
          className="flex items-center gap-2"
        >
          <BriefcaseBusiness
            className="text-blue-500"
            size={28}
          />

          <span className="text-xl font-bold text-white">
            NextHire
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-300">

          <a href="#features">Features</a>

          <a href="#how-it-works">How It Works</a>

          <a href="#faq">FAQ</a>

        </nav>

        <div className="flex items-center gap-3">

          <Link to="/login">

            <Button variant="outline">
              Login
            </Button>

          </Link>

          <Link to="/register">

            <Button>
              Get Started
            </Button>

          </Link>

        </div>

      </div>
    </header>
  );
};

export default Navbar;