import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUser } from "@/contexts/UserContext";
import { Home, FileText, Wrench, User, LogOut, LogIn } from "lucide-react";

export const Navigation = () => {
  const { user, logout, switchRole } = useUser();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  const handleRoleSwitch = (role: "citizen" | "worker") => {
    switchRole(role);
    if (role === "worker") {
      navigate("/worker");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <nav className="bg-gradient-header shadow-card border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-lg">J</span>
              </div>
              <span className="text-white font-bold text-xl">Jansamadhan</span>
            </Link>

            {user && (
              <div className="hidden md:flex items-center space-x-6">
                <Link
                  to="/"
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                    isActive("/")
                      ? "bg-white/20 text-white"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <Home size={16} />
                  <span>Home</span>
                </Link>

                {user.role === "citizen" ? (
                  <>
                    <Link
                      to="/dashboard"
                      className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                        isActive("/dashboard")
                          ? "bg-white/20 text-white"
                          : "text-white/80 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      <FileText size={16} />
                      <span>My Issues</span>
                    </Link>
                    <Link
                      to="/report"
                      className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                        isActive("/report")
                          ? "bg-white/20 text-white"
                          : "text-white/80 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      <FileText size={16} />
                      <span>Report Issue</span>
                    </Link>
                  </>
                ) : (
                  <Link
                    to="/worker"
                    className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                      isActive("/worker")
                        ? "bg-white/20 text-white"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <Wrench size={16} />
                    <span>Work Queue</span>
                  </Link>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                    <User size={16} className="mr-2" />
                    <span className="hidden sm:block">{user.name}</span>
                    <Badge variant="secondary" className="ml-2 capitalize">
                      {user.role}
                    </Badge>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem onClick={() => handleRoleSwitch("citizen")}>
                    <FileText size={16} className="mr-2" />
                    Switch to Citizen
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleRoleSwitch("worker")}>
                    <Wrench size={16} className="mr-2" />
                    Switch to Worker
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="text-destructive">
                    <LogOut size={16} className="mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                <LogIn size={16} className="mr-2" />
                Login
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};