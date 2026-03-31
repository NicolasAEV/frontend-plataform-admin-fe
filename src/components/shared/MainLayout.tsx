import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/auth.store';
import { useLogout } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import {
  LayoutDashboard,
  Users,
  Dumbbell,
  UtensilsCrossed,
  LogOut,
  Menu,
  X,
  Sparkles,
  Settings,
  MessageCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { FloatingChatWidgetContainer } from '@/features/conversation';

interface MainLayoutProps {
  readonly children: React.ReactNode;
}

const navigation = [
  { name: 'Dashboard', href: '/app/dashboard', icon: LayoutDashboard },
  { name: 'Clientes', href: '/app/clients', icon: Users },
  { name: 'Chat', href: '/app/chat', icon: MessageCircle },
  { name: 'Rutinas', href: '/app/routines', icon: Dumbbell },
  { name: 'Nutrición', href: '/app/nutrition', icon: UtensilsCrossed },
  { name: 'Generador IA', href: '/app/ai-chat', icon: Sparkles },
  { name: 'Configuración', href: '/app/settings', icon: Settings },
];

export function MainLayout({ children }: MainLayoutProps) {
  const location = useLocation();
  const user = useAuthStore((state) => state.user);
  const logoutMutation = useLogout();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col">
        <div className="flex flex-col grow bg-slate-900/95 backdrop-blur-xl pt-5 pb-4 overflow-y-auto shadow-2xl relative">
          {/* Glassmorphism right edge */}
          <div className="absolute top-0 right-0 bottom-0 w-px bg-linear-to-b from-transparent via-slate-600/30 to-transparent"></div>
          <div className="flex items-center shrink-0 px-6">
            <div className="bg-linear-to-br from-orange-500 to-orange-600 p-2 rounded-xl shadow-lg shadow-orange-500/30">
              <Dumbbell className="h-6 w-6 text-white" />
            </div>
            <span className="ml-3 text-xl font-bold text-white">Fitness Coach</span>
          </div>

          <div className="mt-8 grow flex flex-col">
            <nav className="flex-1 px-4 space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={cn(
                      'group flex items-center px-3 py-3 text-sm font-medium rounded-xl transition-all duration-300',
                      isActive
                        ? 'bg-linear-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30'
                        : 'text-slate-300 hover:bg-slate-800/50 hover:text-white hover:shadow-md'
                    )}
                  >
                    <Icon className={cn(
                      "mr-3 h-5 w-5 shrink-0 transition-transform duration-300",
                      isActive ? "scale-110" : "group-hover:scale-110"
                    )} />
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="shrink-0 flex p-4 bg-slate-900/50 relative">
            {/* Glassmorphism top divider */}
            <div className="absolute top-0 left-4 right-4 h-px bg-linear-to-r from-transparent via-slate-600/40 to-transparent"></div>
            <div className="flex items-center w-full">
              <div className="flex-1">
                <p className="text-sm font-medium text-white">{user?.firstName} {user?.lastName}</p>
                <p className="text-xs text-slate-400">{user?.email}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                disabled={logoutMutation.isPending}
                title="Logout"
                className="text-slate-400 hover:text-white hover:bg-slate-800/50"
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile menu */}
      <div className="md:hidden">
        <div className="fixed top-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-xl shadow-lg">
          <div className="flex items-center justify-between h-16 px-4 relative">
            {/* Glassmorphism bottom divider */}
            <div className="absolute bottom-0 left-4 right-4 h-px bg-linear-to-r from-transparent via-slate-600/40 to-transparent"></div>
          <div className="flex items-center">
            <div className="bg-linear-to-br from-orange-500 to-orange-600 p-2 rounded-lg shadow-lg shadow-orange-500/30">
              <Dumbbell className="h-5 w-5 text-white" />
            </div>
            <span className="ml-3 text-lg font-bold text-white">Fitness Coach</span>
            </div>
            <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-slate-300 hover:text-white hover:bg-slate-800/50"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="fixed inset-0 z-30 bg-slate-900 pt-16">
            <nav className="px-4 py-6 space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'flex items-center px-4 py-4 text-base font-medium rounded-xl transition-all duration-300',
                      isActive
                        ? 'bg-linear-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30'
                        : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                    )}
                  >
                    <Icon className="mr-3 h-6 w-6" />
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            <div className="absolute bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-xl">
              <div className="p-4 relative">
                {/* Glassmorphism top divider */}
                <div className="absolute top-0 left-4 right-4 h-px bg-linear-to-r from-transparent via-slate-600/40 to-transparent"></div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white">{user?.firstName} {user?.lastName}</p>
                  <p className="text-xs text-slate-400">{user?.email}</p>
                </div>
                <Button variant="ghost" size="icon" onClick={handleLogout} disabled={logoutMutation.isPending} className="text-slate-400 hover:text-white hover:bg-slate-800/50">
                  <LogOut className="h-5 w-5" />
                </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main content */}
      <div className="md:pl-64 flex flex-col flex-1">
        <main className="flex-1 pt-16 md:pt-0">
          {children}
        </main>
      </div>

      {/* Floating Chat Widget */}
      <FloatingChatWidgetContainer />
    </div>
  );
}
