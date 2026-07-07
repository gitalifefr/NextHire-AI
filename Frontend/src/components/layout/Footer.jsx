import { BriefcaseBusiness } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 py-14">

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">

        <div className="flex items-center gap-3">

          <BriefcaseBusiness className="text-blue-500" />

          <span className="text-xl font-bold text-white">
            NextHire
          </span>

        </div>

        <div className="flex gap-8 text-zinc-400">

          <a href="#features">Features</a>

          <a href="#how-it-works">How It Works</a>

          <a href="#">Privacy</a>

          <a href="#">Terms</a>

        </div>

        <p className="text-sm text-zinc-500">
          © 2026 NextHire. All rights reserved.
        </p>

      </div>

    </footer>
  );
};

export default Footer;