import { BriefcaseBusiness, Bell, LogOut } from "lucide-react";
import { useAuth } from "../../auth/hooks/useAuth";
import { useNavigate } from "react-router";

const DashboardLayout = ({ children }) => {
  const { user, handleLogout } = useAuth();
  const navigate = useNavigate();

  const logout = async () => {
    await handleLogout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">

      {/* Header */}

      <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-xl">

        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

          <div className="flex items-center gap-3">

            <BriefcaseBusiness
              className="text-blue-500"
              size={30}
            />

            <div>

              <h1 className="text-xl font-bold">
                NextHire
              </h1>

              <p className="text-xs text-zinc-500">
                AI Interview Platform
              </p>

            </div>

          </div>

          <div className="flex items-center gap-6">

            <button className="rounded-xl bg-zinc-900 p-3 hover:bg-zinc-800">

              <Bell size={18} />

            </button>

            <div className="text-right">

              <h3 className="font-medium">

                {user?.username || "Guest"}

              </h3>

              <p className="text-xs text-zinc-500">

                {user?.email}

              </p>

            </div>

            <button
              onClick={logout}
              className="rounded-xl bg-red-500/10 p-3 text-red-400 transition hover:bg-red-500/20"
            >

              <LogOut size={18} />

            </button>

          </div>

        </div>

      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">

        {children}

      </main>

    </div>
  );
};

export default DashboardLayout;